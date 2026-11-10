export const chatbotDataset = [
  {
    id: "intro_1",
    keywords: ["about", "who is", "introduce", "tell me about", "summary", "overview"],
    answer: "Abinash Swain is a B.Tech CSE (AI & ML) student at Centurion University of Technology and Management (CUTM), Bhubaneswar, graduating in 2027 with a 9.01 CGPA. He builds fully local RAG document Q&A systems over PDFs, images and handwritten pages, plus predictive ML pipelines that run without a cloud API."
  },
  {
    id: "intro_2",
    keywords: ["30s", "in 30 seconds", "quick intro", "elevator pitch", "short intro"],
    answer: "Abinash Swain – AI/ML developer at CUTM (9.01 CGPA), 2027 graduate. Builds offline RAG systems with FAISS, ChromaDB, Ollama and OCR, an MCP tool server for the ML lifecycle,. Core stack: Python, FastAPI, SQL, Pandas, scikit-learn."
  },
  {
    id: "intro_3",
    keywords: ["background", "profile", "who are you"],
    answer: "Abinash works where document processing meets machine learning: extracting text from born-digital PDFs, scans and handwriting, retrieving the right evidence, and forcing a small local model to answer only from that evidence or refuse. Alongside that he does classical supervised learning — classification, regression and EDA — end to end."
  },
  {
    id: "roles_1",
    keywords: ["roles", "fit for", "suitable roles", "what roles", "job roles", "position", "which role"],
    answer: "He targets AI/ML Developer, RAG / LLM Application Engineer, Applied ML Engineer and Full-Stack AI Engineer (Python + React) roles. The document-AI and OCR work makes him a specific fit for teams building document intelligence, knowledge search or agentic tooling."
  },
  {
    id: "roles_2",
    keywords: ["best role", "ideal role", "recommended role"],
    answer: "Ideal roles: AI/ML Developer focused on RAG and Document AI, or Applied ML Engineer. He has shipped working systems for all of it — a local RAG assistant, a handwriting recognition agent, and an MCP tool server for the full tabular ML lifecycle."
  },
  {
    id: "projects_all",
    keywords: ["projects", "top projects", "all projects", "list projects", "project list"],
    answer: "Abinash's four public projects:\n1. Retrieval-Augmented Vision AI Assistant (DocuLens) — local RAG Q&A over PDFs and images with citations and refusal.\n2. Document Understanding Agent for Handwritten Text — TrOCR handwriting pipeline with hybrid retrieval and claim-by-claim verification.\n3. MLOps & Autonomous Data Agent with MCP — FastMCP server exposing nine MLOps tools over stdio."
  },
  {
    id: "mcp_1",
    keywords: ["mcp", "mcp agent", "model context protocol", "autonomous data agent", "fastmcp"],
    answer: "The MLOps & Autonomous Data Agent is a Python MCP server built on the official FastMCP SDK. It exposes nine tools over stdio — dataset profiling and cleaning, model training and evaluation, hyperparameter search, neural network and deep MLP training, confusion-matrix plots, HTML reports and a generated Streamlit dashboard — callable from VS Code, Cursor or Claude Desktop."
  },
  {
    id: "mcp_2",
    keywords: ["autonomous agent", "agentic", "tool calling", "chromadb", "ollama"],
    answer: "In the MCP engine, everything runs locally: median/mode imputation and one-hot encoding inside the profiling tool, 3-fold cross-validated hyperparameter search, ChromaDB vector search and Ollama inference for grounded analysis, and 300-DPI confusion matrices via matplotlib and seaborn. The one hard rule was that stdout may only carry JSON-RPC frames, so all logging goes to stderr."
  },
  {
    id: "doculens_1",
    keywords: ["doculens", "document rag", "vision", "pdf", "knowledge engine", "retrieval augmented vision"],
    answer: "DocuLens is a fully local RAG document Q&A system. PyMuPDF reads native PDF text, Tesseract OCR transcribes scans and images, pdfplumber picks up tables; chunks are embedded with nomic-embed-text into a FAISS index, and qwen2.5:3b through Ollama answers only from the retrieved evidence."
  },
  {
    id: "doculens_2",
    keywords: ["rag system", "document qa", "pdf rag", "hallucination", "citations", "refusal"],
    answer: "DocuLens prevents hallucination with five layered controls: a similarity threshold that refuses instead of prompting, a 16-rule grounding prompt, numeric verification that rejects any figure missing from the evidence, server-side page citations the model cannot invent, and a fixed refusal sentence. The repository documents hallucination as reduced, not eliminated."
  },
  {
    id: "handwriting_1",
    keywords: ["handwriting", "trocr", "ocr", "document understanding", "handwritten"],
    answer: "The Document Understanding Agent reads handwritten pages. Pages are preprocessed (binarize, deskew, line segmentation) and read by TrOCR-base, while printed scans go to Tesseract and native text goes to PyMuPDF. Text is indexed in ChromaDB, retrieved through dense + BM25 with RRF fusion and a cross-encoder rerank, then answered claim by claim. Nothing needs an API key."
  },
  {
    id: "handwriting_2",
    keywords: ["cer", "wer", "handwriting accuracy", "prescription", "confidence"],
    answer: "Measured numbers are for the shipped synthetic handwriting page: 5 of 5 lines segmented, 0.017 character error rate, 0.204 word error rate, 0.993 mean token confidence. No accuracy number is claimed for real human handwriting because none has been measured against a transcript — on one genuine prescription photo, TrOCR produced fluent text that appears nowhere on the page at 0.09 confidence, the gate removed it, and the system refused."
  },
  {
    id: "predictive_1",
    keywords: ["predictive", "random forest", "gradient boosting", "mlp", "classification", "regression"],
    answer: "Predictive modelling runs through the MLOps & Autonomous Data Agent: a FastMCP server that profiles and cleans a dataset, trains scikit-learn Random Forest and Gradient Boosting models plus MLP and deep MLP networks, searches hyperparameters, and returns confusion matrices, an HTML report and a generated Streamlit dashboard. Everything executes locally."
  },
  {
    id: "predictive_2",
    keywords: ["internpe", "ipl", "used car", "diabetes", "internship project"],
    answer: "The InternPe internship (Offer ID IPI#87258, 10 August – 06 September 2026) covered an IPL match predictor built from preprocessing, feature engineering and one-hot encoding, plus a used-car price regression model and a diabetes risk prediction model, in Python, Pandas, NumPy and Scikit-learn on Google Colab."
  },
  {
    id: "skills_1",
    keywords: ["skills", "tech stack", "technologies", "tools", "languages"],
    answer: "Core technical skills: Python, SQL, Java, C/C++, Pandas, NumPy, scikit-learn, PyTorch, Random Forest, RAG, FAISS, ChromaDB, Ollama, TrOCR, Tesseract OCR, PyMuPDF, BM25 and cross-encoder reranking, FastAPI, FastMCP, Streamlit, React and MySQL/SQLite."
  },
  {
    id: "skills_2",
    keywords: ["daily tools", "tools he uses", "stack"],
    answer: "Day to day he works in Python inside VS Code and Google Colab with Git for version control, ships APIs in FastAPI, builds dashboards in Streamlit with Matplotlib and Seaborn, and runs models and embeddings locally through Ollama and FAISS or ChromaDB."
  },
  {
    id: "skills_3",
    keywords: ["machine learning", "deep learning", "ml skills"],
    answer: "On the ML side: scikit-learn for classification and regression with feature engineering and stratified validation, PyTorch for neural networks, plus TrOCR and Tesseract for document and handwriting recognition feeding into retrieval."
  },
  {
    id: "llm_rag_exp",
    keywords: ["llm", "llms", "rag experience", "has he worked with", "experience with rag", "experience with llm"],
    answer: "Yes — two shipped RAG systems: DocuLens over PDFs and images using FAISS and qwen2.5:3b via Ollama, and the handwriting agent using ChromaDB with BM25 and cross-encoder reranking. Both handle extraction, chunking, retrieval, grounding and refusal, and both are documented with their evaluation harnesses."
  },
  {
    id: "education_1",
    keywords: ["education", "college", "university", "study", "student", "degree"],
    answer: "Abinash is pursuing B.Tech in Computer Science & Engineering with specialization in Artificial Intelligence and Machine Learning at Centurion University of Technology and Management (CUTM), Bhubaneswar, started August 2024 and graduating 2027."
  },
  {
    id: "education_2",
    keywords: ["cgpa", "marks", "academic", "grades", "12th", "higher secondary"],
    answer: "CGPA is 9.01 / 10.0 at CUTM. Before that, Higher Secondary (+2 Science, Mathematics and Computer Science) at Royal Higher Secondary Education, Bhubaneswar with 78%."
  },
  {
    id: "experience_1",
    keywords: ["experience", "internship", "intern", "work experience", "internpe"],
    answer: "He completed a 4-week AI/ML internship at InternPe running 10 August – 06 September 2026 (Offer ID IPI#87258): preprocessing and EDA workflows, an IPL match predictor, used-car price regression and diabetes risk prediction, in Python, Pandas, NumPy, scikit-learn, Matplotlib, Seaborn and Google Colab."
  },
  {
    id: "experience_2",
    keywords: ["tutorialspoint", "training", "inventory", "6 week", "six week"],
    answer: "He completed a 6-week training at TutorialsPoint Academy (May – July 2026) building an AI-powered smart inventory management system in Python, covering inventory data analysis, pattern detection and workflow automation. Certificate of Completion TP-1OTGS7EX dated 29 July 2026."
  },
  {
    id: "certifications",
    keywords: ["certification", "certifications", "courses", "certificates"],
    answer: "Certifications: Oracle Agentic AI Certified Foundations Associate (17 Aug 2026), Adobe AI Essentials for Marketers (1 Sep 2026), Tata and Deloitte GenAI/Data Analytics job simulations on Forage, TutorialsPoint Smart Inventory Management with Python (TP-1OTGS7EX), and the InternPe internship completion certificate (IPI#87258)."
  },
  {
    id: "location",
    keywords: ["location", "where", "city", "based"],
    answer: "Abinash is based in Bhubaneswar, Odisha, India, and is open to remote as well as on-site roles."
  },
  {
    id: "hire_1",
    keywords: ["hire", "contact", "email", "how can i hire", "reach", "connect"],
    answer: "Contact Abinash at swainabinash839@gmail.com or +91-7077475818. LinkedIn: https://www.linkedin.com/in/abinash-swain-a941a3330/, GitHub: https://github.com/abinash123hg. Open to full-time roles from 2027 and to technical collaborations now."
  },
  {
    id: "hire_2",
    keywords: ["available", "availability", "open to work", "joining"],
    answer: "He is a 2027 graduate targeting full-time AI/ML roles, and is open now to technical collaborations, data science projects and internships. Email or LinkedIn is the fastest way to reach him."
  },
  {
    id: "strengths",
    keywords: ["strengths", "strong points", "what is he good at"],
    answer: "Key strengths: grounding — citations assembled server-side and numeric verification against evidence; honest measurement — he reports the numbers he actually ran and says when something is unmeasured; and end-to-end delivery, from OCR pipeline to FastAPI backend to working dashboard."
  },
  {
    id: "weakness",
    keywords: ["weakness", "weaknesses", "improvement areas"],
    answer: "Handwriting accuracy on real human samples is not yet measured against a transcript — only synthetic pages have a CER number. He is explicit about that gap rather than quoting a model card figure, and closing it is the next step."
  },
  {
    id: "future",
    keywords: ["future", "goals", "ambition", "next", "plans"],
    answer: "Goal: an AI/ML engineering role from 2027 building local RAG and document-AI systems — retrieval pipelines that answer only from evidence, cite real pages, verify numbers, and refuse when the evidence is not there."
  },
  {
    id: "python",
    keywords: ["python"],
    answer: "Python is Abinash's primary language. He uses it for the OCR and RAG pipelines, FastAPI backends, scikit-learn and PyTorch models, Streamlit dashboards, and the MCP tool server."
  },
  {
    id: "pytorch",
    keywords: ["pytorch", "deep learning framework"],
    answer: "PyTorch runs TrOCR in the handwriting agent — binarized, deskewed and segmented lines are read line by line, with printed pages kept on the faster Tesseract path because TrOCR costs about 11 seconds for a five-line page and three minutes for a printed one."
  },
  {
    id: "fastapi",
    keywords: ["fastapi", "api", "backend"],
    answer: "FastAPI backs both document systems: DocuLens and the handwriting agent expose their upload, indexing and question endpoints through FastAPI, each covered by a pytest suite for the routes."
  },
  {
    id: "mlops",
    keywords: ["mlops", "deployment", "production", "docker"],
    answer: "His MLOps work is the MCP engine: profiling, preprocessing, training, 3-fold hyperparameter search, evaluation and report artifacts run from a single prompt in the IDE, with no external API and no data leaving the machine. It claims no benchmark scores — the tools are exercised through the documented MCP client setup."
  },
  {
    id: "computer_vision",
    keywords: ["computer vision", "cv", "vision", "opencv"],
    answer: "Computer vision shows up as document vision: OpenCV preprocessing (binarize, deskew, line segmentation) feeding TrOCR, Tesseract OCR over scans, and PyMuPDF reading native text layers, all in the two document-AI projects."
  },
  {
    id: "data_analysis",
    keywords: ["data analysis", "data analytics", "eda"],
    answer: "EDA is the InternPe internship work plus the MLOps engine's profiling stage: cleaning and imputation, feature engineering, one-hot encoding, correlation and distribution analysis, and reporting in Matplotlib, Seaborn and Streamlit."
  },
  {
    id: "fallback_1",
    keywords: [],
    answer: "I can tell you about Abinash's three projects — DocuLens, the handwriting document agent and the FastMCP MLOps engine — plus his skills, internship, education or how to contact him. What would you like to know?"
  },
  {
    id: "fallback_2",
    keywords: [],
    answer: "Ask about his local RAG and OCR work, the MCP tool server, his predictive ML models, his InternPe internship, certifications, or the best way to reach him."
  },
  {
    id: "fallback_3",
    keywords: [],
    answer: "Try a specific question: how DocuLens prevents hallucination, what the handwriting agent measured, which skills and tools he uses, or where he is based."
  },
  {
    id: "fallback_4",
    keywords: [],
    answer: "I have details on Abinash's document-AI projects, ML work, skills, education and availability. Ask a specific question and I'll answer from what the portfolio actually documents."
  },
  {
    id: "fallback_5",
    keywords: [],
    answer: "Abinash works on RAG, OCR and applied machine learning, mostly fully local. You can ask about any of the four projects or about his 2027 job search."
  }
];
