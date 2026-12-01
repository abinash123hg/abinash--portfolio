import { PendulumFooter } from "../components/PendulumFooter";

export function Work() {
  return (
    <div className="page-container page-work">
      <section className="work-section">
        <div className="section-header">
          <span className="section-label">Work</span>
          <h2 className="section-title">Selected work</h2>
          <p className="section-subtitle">
            Featured work
          </p>
        </div>
        <p className="work-description">
          A selection of projects focused on practical AI, machine learning, retrieval systems, data
          analysis, and intelligent automation.
        </p>

        <div className="work-grid">
          <div className="work-card">
            <div className="work-number">01</div>
            <div className="work-title">MLOps & Autonomous Data Agent with MCP</div>
            <div className="work-description">
              AI/ML platform with an MCP server for VS Code, Cursor, and Claude Desktop. Automates
              dataset profiling, preprocessing, model training, evaluation, and RAG-based analysis.
            </div>
            <div className="work-stack">
              <span>Python</span> <span>Pandas</span> <span>NumPy</span> <span>Scikit-learn</span>
              <span>ChromaDB</span> <span>RAG</span> <span>Ollama</span> <span>FastMCP</span>
              <span>Streamlit</span> <span>Matplotlib</span> <span>Seaborn</span>
            </div>
            <a href="https://github.com/abinash123hg" className="work-link" target="_blank" rel="noreferrer">
              GitHub
            </a>
          </div>

          <div className="work-card">
            <div className="work-number">02</div>
            <div className="work-title">Retrieval-Augmented Vision AI Assistant (DocuLens)</div>
            <div className="work-description">
              Fully local RAG question-answering over PDFs and scanned images, with page-level citations
              and a strict refusal path. A document Q&A system that runs entirely offline. PyMuPDF reads
              native PDF text, Tesseract OCR transcribes scans and images and pdfplumber picks up tables;
              chunks are embedded with nomic-embed-text into a FAISS index, and qwen2.5:3b through Ollama
              answers only from the retrieved evidence — or refuses when the evidence is not there.
            </div>
            <div className="work-stack">
              <span>Python</span> <span>FastAPI</span> <span>RAG</span> <span>FAISS</span>
              <span>Ollama</span> <span>nomic-embed-text</span> <span>qwen2.5:3b</span>
              <span>PyMuPDF</span> <span>Tesseract OCR</span> <span>pdfplumber</span>
              <span>HTML/CSS/JavaScript</span>
            </div>
            <a href="https://github.com/abinash123hg" className="work-link" target="_blank" rel="noreferrer">
              GitHub
            </a>
          </div>

          <div className="work-card">
            <div className="work-number">03</div>
            <div className="work-title">Document Understanding Agent for Handwritten Text</div>
            <div className="work-description">
              Private, offline document Q&A that reads handwritten pages with TrOCR, gated by OCR
              confidence and claim-by-claim verification. A local document Q&A agent built around
              handwriting recognition. Pages are preprocessed (binarize, deskew, line segmentation), read
              by TrOCR for handwriting and Tesseract for printed scans, indexed in ChromaDB, retrieved
              through dense + BM25 + cross-encoder reranking, and answered claim by claim with cited
              excerpts. No API key appears anywhere in the repository.
            </div>
            <div className="work-stack">
              <span>Python</span> <span>FastAPI</span> <span>PyTorch</span> <span>TrOCR</span>
              <span>Tesseract OCR</span> <span>PyMuPDF</span> <span>OpenCV</span> <span>ChromaDB</span>
              <span>BM25</span> <span>Cross-Encoder Reranking</span> <span>Sentence-Transformers</span>
              <span>RAG</span>
            </div>
            <a href="https://github.com/abinash123hg" className="work-link" target="_blank" rel="noreferrer">
              GitHub
            </a>
          </div>
        </div>
      </section>

      <PendulumFooter />
    </div>
  );
}