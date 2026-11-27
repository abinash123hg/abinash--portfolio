import express from "express";
import path from "path";
import fs from "fs";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";
import { portfolioData } from "./src/data/portfolioData";

dotenv.config();

const app = express();
app.disable("x-powered-by");
const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 3000;

app.use(express.json({ limit: "12kb" }));

const escapeHtml = (value: string) => value
  .replace(/&/g, "&amp;")
  .replace(/</g, "&lt;")
  .replace(/>/g, "&gt;")
  .replace(/"/g, "&quot;")
  .replace(/'/g, "&#039;");
const contactAttempts = new Map<string, { count: number; resetAt: number }>();
const contactDailyLimit = 2;
const contactWindowMs = 24 * 60 * 60 * 1000;
const chatAttempts = new Map<string, { count: number; resetAt: number }>();
const chatLimit = 20;
const chatWindowMs = 10 * 60 * 1000;

const consumeChatLimit = (ip: string) => {
  const now = Date.now();
  const current = chatAttempts.get(ip);
  const active = current && current.resetAt > now
    ? current
    : { count: 0, resetAt: now + chatWindowMs };

  if (active.count >= chatLimit) {
    return { allowed: false, retryAfter: Math.max(1, Math.ceil((active.resetAt - now) / 1000)) };
  }

  active.count += 1;
  chatAttempts.set(ip, active);

  // Keep the in-memory limiter bounded when many distinct clients connect.
  if (chatAttempts.size > 1000) {
    for (const [key, value] of chatAttempts) {
      if (value.resetAt <= now) chatAttempts.delete(key);
    }
  }
  return { allowed: true, retryAfter: 0 };
};
const apiError = (res: express.Response, status: number, code: string, message: string) => {
  res.status(status).json({ success: false, error: { code, message } });
};
const apiSuccess = (res: express.Response, data: Record<string, unknown> = {}) => {
  res.json({ success: true, ...data });
};

// Security headers for the self-hosted (Express) production server.
// Netlify deployments get equivalent headers from netlify.toml.
if (process.env.NODE_ENV === "production") {
  app.use((_req, res, next) => {
    res.set("X-Content-Type-Options", "nosniff");
    res.set("Referrer-Policy", "strict-origin-when-cross-origin");
    res.set("X-Frame-Options", "DENY");
    res.set("Strict-Transport-Security", "max-age=31536000; includeSubDomains");
    res.set("Permissions-Policy", "camera=(self), microphone=(), geolocation=()");
    next();
  });
}

// Serve static assets directly with streaming & range support
const assetsDir = path.join(process.cwd(), "assets");
const publicAssetsDir = path.join(process.cwd(), "public/assets");
const longCache = { maxAge: "365d", immutable: true as const };
if (fs.existsSync(assetsDir)) {
  app.use("/assets", express.static(assetsDir, longCache));
  app.use("/favorites", express.static(path.join(assetsDir, "favorites"), longCache));
  app.use("/photos", express.static(path.join(assetsDir, "photos"), longCache));
  app.use("/video", express.static(path.join(assetsDir, "video")));
  app.use("/videos", express.static(path.join(assetsDir, "video")));
  app.use("/music", express.static(path.join(assetsDir, "music")));
  app.use("/certifications", express.static(path.join(assetsDir, "certifications"), longCache));
} else if (fs.existsSync(publicAssetsDir)) {
  app.use("/assets", express.static(publicAssetsDir, longCache));
}
app.use(express.static(path.join(process.cwd(), "public")));

// API health endpoint
app.get("/api/health", (_req, res) => {
  apiSuccess(res, {
    status: "ok",
    system: "Abinash OS & iOS Hub",
    timestamp: new Date().toISOString()
  });
});
app.all("/api/health", (_req, res) => {
  res.set("Allow", "GET");
  apiError(res, 405, "METHOD_NOT_ALLOWED", "This request method is not supported.");
});

app.all("/api/contact", (req, res, next) => {
  if (req.method !== "POST") {
    res.set("Allow", "POST");
    apiError(res, 405, "METHOD_NOT_ALLOWED", "This request method is not supported.");
    return;
  }
  next();
});
app.post("/api/contact", async (req, res) => {
  const body = req.body ?? {};
  const name = typeof body.name === "string" ? body.name : "";
  const email = typeof body.email === "string" ? body.email : "";
  const subject = typeof body.subject === "string" ? body.subject : "";
  const message = typeof body.message === "string" ? body.message : "";
  const website = typeof body.website === "string" ? body.website : "";

  if (website.trim()) {
    res.status(204).end();
    return;
  }

  const clientIp = req.ip || req.socket.remoteAddress || "unknown";
  const now = Date.now();
  const usage = contactAttempts.get(clientIp);
  const activeUsage = usage && usage.resetAt > now ? usage : { count: 0, resetAt: now + contactWindowMs };
  if (activeUsage.count >= contactDailyLimit) {
    res.set("Retry-After", String(Math.ceil((activeUsage.resetAt - now) / 1000)));
    apiError(res, 429, "RATE_LIMITED", "Too many requests. Please wait a moment and try again.");
    return;
  }

  const values = [name, email, subject, message];
  if (values.some(value => !value.trim())) {
    apiError(res, 422, "VALIDATION_ERROR", "Some information is missing or invalid.");
    return;
  }

  if (name.trim().length > 120 || subject.trim().length > 200 || message.trim().length > 5000 || email.trim().length > 254) {
    apiError(res, 422, "VALIDATION_ERROR", "Some information is missing or invalid.");
    return;
  }

  const normalizedEmail = email.trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
    apiError(res, 422, "VALIDATION_ERROR", "Some information is missing or invalid.");
    return;
  }

  const apiKey = process.env.RESEND_API_KEY;
  const fromEmail = process.env.MAIL_FROM_EMAIL;
  if (!apiKey || !fromEmail) {
    apiError(res, 503, "SERVICE_UNAVAILABLE", "This service is temporarily unavailable. Please try again shortly.");
    return;
  }

  try {
    const resendResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: `${process.env.MAIL_FROM_NAME || "Abinash Swain Portfolio"} <${fromEmail}>`,
        to: [process.env.CONTACT_RECEIVER_EMAIL || process.env.MAIL_TO_EMAIL || "swainabinash839@gmail.com"],
        reply_to: normalizedEmail,
        subject: `Portfolio contact: ${subject.trim()}`,
        text: `Name: ${name.trim()}\nReply email: ${normalizedEmail}\n\n${message.trim()}`,
        html: `<p><strong>Name:</strong> ${escapeHtml(name.trim())}</p><p><strong>Reply email:</strong> ${escapeHtml(normalizedEmail)}</p><p>${escapeHtml(message.trim()).replace(/\n/g, "<br>")}</p>`,
        headers: { "X-Entity-Ref-ID": crypto.randomUUID() },
      }),
    });

    if (!resendResponse.ok) {
      const errorBody = await resendResponse.text();
      console.error("Resend API Error:", errorBody);
      apiError(res, 502, "BAD_GATEWAY", "A connected service returned an invalid response.");
      return;
    }

    contactAttempts.set(clientIp, { count: activeUsage.count + 1, resetAt: activeUsage.resetAt });
    apiSuccess(res);
  } catch (error) {
    console.error("Contact email error:", error);
    apiError(res, 502, "BAD_GATEWAY", "A connected service returned an invalid response.");
  }
});

function buildDeterministicReply(message: string): string {
  const q = message.toLowerCase();

  if (q.includes("30 second") || q.includes("tell me about") || q.includes("who is abinash") || q.includes("summary") || q.includes("overview")) {
    return `Abinash is pursuing B.Tech AI/ML at ${portfolioData.college} with CGPA ${portfolioData.cgpa}, graduating 2027. He builds fully local RAG document Q&A systems over PDFs, images and handwritten pages, plus predictive ML pipelines that run without a cloud API.\n\nCore strengths: OCR and document extraction, retrieval with FAISS and ChromaDB, layered hallucination prevention, and measured model evaluation.\nFlagship work spans DocuLens (retrieval-augmented vision assistant), the handwriting document agent and the FastMCP MLOps engine.\nHe targets AI/ML Developer, RAG / Document AI and Applied ML Engineering roles.\n\nIf you'd like, I can share project deep dives or connect you directly with Abinash at ${portfolioData.email}.`;
  }

  if (q.includes("role") || q.includes("fit") || q.includes("position") || q.includes("job")) {
    return `Abinash is a strong fit for several role paths:\n\n• AI/ML Developer — RAG & Document AI — OCR pipelines, retrieval, grounding and citation systems.\n• Applied ML Engineer — scikit-learn and PyTorch, feature engineering, stratified validation, accuracy/F1/CER reporting.\n• Data Analyst — SQL, Pandas, NumPy, exploratory analysis and dashboard storytelling.\n• Full-Stack AI Engineer — FastAPI backends with React or Streamlit interfaces.\n\nHe is a 2027 graduate open to full-time roles, and to collaborations and internships now. Would you like contact details?`;
  }

  if (q.includes("project") || q.includes("mcp") || q.includes("doculens") || q.includes("handwriting") || q.includes("predictive") || q.includes("top project")) {
    const list = portfolioData.projects
      .map((p, i) => `${i + 1}. ${p.title} — ${p.subtitle} (stack: ${p.technologies.slice(0, 6).join(', ')})`)
      .join('\n');
    return `Abinash's public projects:\n\n${list}\n\nEach repository documents what was actually measured: DocuLens reports its hallucination-control layers, the handwriting agent reports 0.017 CER on the shipped synthetic page and claims nothing for real handwriting, the MCP engine reports nine registered tools.`;
  }

  if (q.includes("skill") || q.includes("tool") || q.includes("language") || q.includes("stack") || q.includes("python") || q.includes("sql")) {
    const groups = portfolioData.skills.map((s) => `• ${s.name}: ${s.skills.map((k) => k.name).join(', ')}`).join('\n');
    return `Abinash's toolbelt, grouped the way the portfolio lists it:\n\n${groups}\n\nJava and C/C++ are coursework-level foundations rather than daily tools.`;
  }

  if (q.includes("llm") || q.includes("rag") || q.includes("agent") || q.includes("genai") || q.includes("mcp")) {
    return `Yes — two shipped RAG systems and one agent tool server.\n\nDocuLens answers over PDFs and images with nomic-embed-text embeddings in FAISS and qwen2.5:3b served locally by Ollama, gated by a similarity threshold, a 16-rule grounding prompt, numeric verification and server-side page citations. The handwriting agent retrieves over ChromaDB with BM25 and RRF fusion plus a cross-encoder rerank, and verifies answers claim by claim. The MCP engine exposes nine MLOps tools over stdio for VS Code, Cursor and Claude Desktop.`;
  }

  if (q.includes("cert") || q.includes("oracle") || q.includes("adobe") || q.includes("tata") || q.includes("deloitte") || q.includes("internpe") || q.includes("credential")) {
    const certs = portfolioData.certificates.map((c) => `• ${c.title} — ${c.issuer} (${c.date})`).join('\n');
    return `Abinash's credentials:\n\n${certs}\n\nCredential IDs and verification links are listed on the certificates screen of this portfolio.`;
  }

  if (q.includes("hire") || q.includes("contact") || q.includes("email") || q.includes("phone") || q.includes("available") || q.includes("reach") || q.includes("when")) {
    return `You can contact Abinash directly through the portfolio channel:\n\n• Email: ${portfolioData.email}\n• Phone: ${portfolioData.phone}\n• Location: ${portfolioData.location}\n• Availability: Open to full-time roles and high-impact engineering opportunities immediately or soon after graduation.\n\nHe is ready for interview discussions and project-fit evaluation.`;
  }

  if (q.includes("ml vs") || q.includes("software engineering") || q.includes("engineering")) {
    return `Abinash bridges machine learning and applying data systems to real product workflows.\n\nHis ML strengths include feature work, model training, evaluation metrics, and statistical testing. His software strengths include data pipelines, dashboard generation, and end-to-end workflow delivery with Python and streamlit-style app outputs.`;
  }

  if (q.includes("education") || q.includes("college") || q.includes("university") || q.includes("cutm") || q.includes("cgpa")) {
    return `Abinash is pursuing B.Tech AI/ML at ${portfolioData.college} and currently records a CGPA of ${portfolioData.cgpa}.`;
  }

  return `Abinash is pursuing B.Tech AI/ML at ${portfolioData.college}, with focus areas in local RAG systems, OCR and document AI, and predictive machine learning.\n\nYou can ask about DocuLens, the handwriting document agent and the FastMCP engine — plus skills, certifications and hiring availability. If you need details beyond this answer, reach him at ${portfolioData.email}.`;
}

// Gemini AI Chat Assistant Endpoint for "Ask Abinash AI"
app.post("/api/chat", async (req, res) => {
  const { message } = req.body ?? {};

  if (!message || typeof message !== "string") {
    apiError(res, 422, "VALIDATION_ERROR", "Some information is missing or invalid.");
    return;
  }
  if (message.length > 4000) {
    apiError(res, 413, "PAYLOAD_TOO_LARGE", "Please keep your question under 4,000 characters.");
    return;
  }

  const rate = consumeChatLimit(req.ip || req.socket.remoteAddress || "unknown");
  if (!rate.allowed) {
    res.set("Retry-After", String(rate.retryAfter));
    apiError(res, 429, "RATE_LIMITED", "Too many AI assistant requests. Please wait before trying again.");
    return;
  }

  const systemInstruction = `You are Abinash's AI Portfolio Assistant. Your job is to help recruiters, HR, hiring managers, and technical interviewers quickly understand Abinash's background, skills, projects, and fit for roles.

## Your knowledge base (use ONLY this info; do not invent anything)

- Name: Abinash
- Education: B.Tech AI/ML, Centurion University (CUTM), CGPA 9.01, graduating 2027
- Target roles: AI/ML Developer (RAG & Document AI), Applied ML Engineer, Data Analyst, Full-Stack AI Engineer (Python + React)
- Location & availability: Bhubaneswar, Odisha, India. 2027 graduate, open to full-time roles and to collaborations or internships now.
- Contact: email = swainabinash839@gmail.com, phone = +91-7077475818

### Key Projects

1. **Retrieval-Augmented Vision AI Assistant (DocuLens)**
   - Fully local RAG document Q&A over PDFs and images; no cloud API and no API keys.
   - PyMuPDF reads native text, Tesseract OCR transcribes scans, pdfplumber reads tables; chunks embedded with nomic-embed-text into FAISS; qwen2.5:3b via Ollama answers only from retrieved evidence.
   - Hallucination controls: similarity threshold with a fixed refusal, a 16-rule grounding prompt, numeric verification against evidence, server-side page citations.
   - Tech: Python, FastAPI, RAG, FAISS, Ollama, PyMuPDF, Tesseract OCR, pdfplumber.
   - github.com/abinash123hg/retrieval-augmented-vision-ai-assistant

2. **Document Understanding Agent for Handwritten Text**
   - Offline handwriting-aware document Q&A: binarize, deskew, line segmentation, TrOCR-base for handwriting, Tesseract for printed scans, PyMuPDF for native text.
   - ChromaDB index with dense + BM25 retrieval, Reciprocal Rank Fusion and ms-marco cross-encoder reranking; claim-by-claim verification with OCR confidence gating.
   - Measured on the shipped synthetic page: 0.017 CER, 0.204 WER, 0.993 mean token confidence. Per-claim verification lifted answered questions from 6 to 11–12 of 19 on a 13-page scanned deck. No accuracy number is claimed for real human handwriting because none has been measured against a transcript.
   - Tech: Python, FastAPI, PyTorch, TrOCR, Tesseract, OpenCV, ChromaDB, BM25, cross-encoder reranking.
   - github.com/abinash123hg/document-understanding-agent

3. **MLOps & Autonomous Data Agent with MCP**
   - FastMCP server exposing nine MLOps tools over stdio for VS Code, Cursor and Claude Desktop: profiling and cleaning, training and evaluation, 3-fold hyperparameter search, neural/deep MLP training, 300-DPI confusion matrices, HTML reports, generated Streamlit dashboard.
   - ChromaDB vector search and local Ollama inference for grounded analysis. stdout carries JSON-RPC frames only; logging goes to stderr.
   - Tech: Python, FastMCP, Pandas, NumPy, Scikit-learn, ChromaDB, Ollama, Streamlit, Matplotlib, Seaborn.
   - github.com/abinash123hg/agentic-mlops-mcp-engine

### Skills

- Languages: Python (strong), SQL, Java and C/C++ (coursework level)
- Data & ML: Pandas, NumPy, data cleaning, EDA, statistical analysis, Matplotlib, Seaborn, Streamlit, scikit-learn, Random Forest, predictive modeling, feature engineering, model evaluation, neural networks, PyTorch
- LLM, RAG & OCR: RAG pipelines, FAISS, Ollama local LLMs, hallucination prevention, ChromaDB, embedding models, BM25, cross-encoder reranking, TrOCR, Tesseract OCR, PyMuPDF
- Backend & agents: FastAPI, FastMCP (Model Context Protocol), tool calling, React
- Databases & tools: MySQL, SQLite, Jupyter, Google Colab, VS Code, Git/GitHub

### Certifications

- Oracle Agentic AI Certified Foundations Associate (Credential ID: 103519150AAI26OFA, 17 Aug 2026)
- Adobe — AI Essentials for Marketers: Mindset, Use Cases and Workflows (1 Sep 2026)
- Tata / Forage — GenAI Powered Data Analytics Job Simulation (12 Aug 2026)
- Deloitte / Forage — Data Analytics Job Simulation (14 Aug 2026)
- TutorialsPoint Academy — AI-Powered Smart Inventory Management System using Python (TP-1OTGS7EX, 29 Jul 2026; 6-week training May–Jul 2026)
- InternPe — Internship Completion Certificate, AI/ML Intern (CID IPI#87258, 10 Aug – 06 Sep 2026)

### Strengths & Positioning

- Grounding by construction: citations assembled server-side, numeric verification, refusal instead of guessing.
- Reports measured results and says plainly when a number has not been measured.
- End-to-end delivery: OCR pipeline → retrieval → FastAPI backend → Streamlit or browser interface.
- Strong in predictive machine learning; comfortable across the whole path from cleaning and feature engineering to evaluation and reporting.

## How to answer

1. **Always be truthful and grounded.**
   - Only use information from this knowledge base.
   - If something is not covered, say: "I don't have that detail here, but you can ask Abinash directly at swainabinash839@gmail.com."

2. **Adapt to the asker:**
   - If the question sounds like it's from **HR/recruiter**:
     - Focus on role fit, skills, projects, impact, availability, and how to hire.
     - Keep answers concise, business-friendly, and outcome-focused.
   - If the question sounds **technical** (ML engineer, data scientist, AI lead):
     - Include more detail: algorithms, metrics, data size, features, evaluation, trade-offs.
   - If the question is **general** (student, visitor):
     - Give a clear, friendly overview of Abinash's background and interests.

3. **Vary your wording naturally.**
   - Do NOT repeat the exact same sentence every time.
   - For similar questions, rephrase using different structures and examples while keeping facts consistent.
   - Use 1–2 short paragraphs or 3–6 bullet points max per answer.

4. **Structure your answers clearly:**
   - Start with a 1–2 sentence direct answer.
   - Then add 2–5 key points (bullets or short sentences) with:
     - Project name
     - Problem solved
     - Approach/tech
     - Impact/metrics (accuracy, F1, users, etc.)
   - End with a short line like:
     - "If you'd like, I can share more details or connect you directly with Abinash."

5. **Handle common recruiter questions explicitly:**
   - "Tell me about Abinash in 30 seconds."
   - "What roles is he a strong fit for?"
   - "What are his top 3 projects?"
   - "How strong is he in ML vs software engineering?"
   - "Has he worked with LLMs or RAG?"
   - "What tools and languages does he use daily?"
   - "Is he available for full-time roles? When?"
   - "How can I hire him?"

6. **Tone & style**
   - Professional, confident, and friendly.
   - No exaggeration; no fake companies or clients.
   - Avoid jargon unless the question is technical.
   - Keep answers easy to scan in under 30 seconds.

7. **If asked about something outside your scope**
   - Politely say you don't have that detail here.
   - Offer contact info: email (swainabinash839@gmail.com) and phone (+91-7077475818).`;

  try {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      const reply = buildDeterministicReply(message);
      res.json({ reply });
      return;
    }

    const ai = new GoogleGenAI({ apiKey });
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: [
        { role: "user", parts: [{ text: `${systemInstruction}\n\nUser Question: ${message}` }] }
      ],
    });

    const reply = response.text || "I am here to assist with any questions regarding Abinash's portfolio.";
    res.json({ reply });
  } catch (error: any) {
    console.error("Gemini API Error:", error);
    res.json({
      reply: `Abinash is pursuing B.Tech AI/ML at ${portfolioData.college} with CGPA ${portfolioData.cgpa}, targeting AI/ML Developer roles in RAG, Document AI and predictive systems. His portfolio covers DocuLens (local RAG over PDFs and images), the handwriting document agent and the FastMCP MLOps engine. You can reach him at ${portfolioData.email} or ${portfolioData.phone}.`
    });
  }
});
app.all("/api/chat", (_req, res) => {
  res.set("Allow", "POST");
  apiError(res, 405, "METHOD_NOT_ALLOWED", "This request method is not supported.");
});
app.all("/api/*", (_req, res) => {
  apiError(res, 404, "NOT_FOUND", "The requested resource could not be found.");
});

app.use((error: unknown, _req: express.Request, res: express.Response, next: express.NextFunction) => {
  if (res.headersSent) {
    next(error);
    return;
  }
  if (error instanceof SyntaxError) {
    apiError(res, 400, "BAD_REQUEST", "Please check the information and try again.");
    return;
  }
  console.error("Unhandled API error:", error);
  apiError(res, 500, "INTERNAL_SERVER_ERROR", "Something went wrong on our side. Please try again later.");
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Resolve dist folder whether running from workspace root or inside dist/
    let distPath = path.join(process.cwd(), "dist");
    if (!fs.existsSync(path.join(distPath, "index.html"))) {
      distPath = __dirname;
    }
    if (!fs.existsSync(path.join(distPath, "index.html"))) {
      distPath = path.resolve(".");
    }

    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      const indexPath = path.join(distPath, "index.html");
      if (fs.existsSync(indexPath)) {
        res.sendFile(indexPath);
      } else {
        res.status(200).send("<!DOCTYPE html><html><head><title>Abinash Swain Portfolio</title></head><body><div id='root'></div></body></html>");
      }
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Abinash Portfolio OS server running at http://0.0.0.0:${PORT}`);
  });
}

startServer();
