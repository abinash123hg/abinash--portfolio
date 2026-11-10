import { PortfolioData } from '../types';

export const portfolioData: PortfolioData = {
  name: 'Abinash Swain',
  title: 'AI/ML Developer (RAG, OCR & Machine Learning)',
  headline: 'AI/ML Developer building local RAG systems, OCR and document-AI pipelines, and practical predictive models',
  targetRole: 'AI/ML Developer — RAG, Document AI & Predictive Systems',
  availabilityStatus: 'Open to AI/ML engineering roles, technical collaborations, and data science opportunities',
  aiDisclosure: 'I use AI tools to assist with ideation, drafting, and code scaffolding. All architectural decisions, end-to-end implementations, and evaluation benchmarks are 100% my own.',
  bio: 'B.Tech Computer Science and Engineering student specializing in Artificial Intelligence and Machine Learning at Centurion University of Technology and Management. I build end-to-end machine learning pipelines, local RAG and OCR document-AI systems, and actionable data products.',
  aboutEditorial: `I am an AI/ML Developer focused on turning complex documents and data into predictive systems and practical insights. My work spans Retrieval-Augmented Generation (RAG), OCR and handwriting recognition, supervised learning, exploratory data analysis, and production-minded model workflows.

I am currently expanding my real-world experience through a 6-week training program at TutorialsPoint Academy and an AI/ML internship at InternPe, alongside certifications in agentic AI foundations and applied generative-AI workflows.

Based in Bhubaneswar, Odisha, India, I am actively seeking AI/ML engineering roles, technical collaborations, and data science opportunities.`,
  location: 'Bhubaneswar, Odisha, India',
  email: 'swainabinash839@gmail.com',
  phone: '+91-7077475818',
  github: 'https://github.com/abinash123hg',
  linkedin: 'https://www.linkedin.com/in/abinash-swain-a941a3330',
  cgpa: '9.01 / 10.0',
  college: 'Centurion University of Technology and Management (CUTM)',
  
  quickStats: [
    { label: 'Current Role', value: 'AI/ML Developer', subtext: 'RAG, OCR & Machine Learning' },
    { label: 'Primary Focus', value: 'Document AI', subtext: 'Local RAG & Handwriting OCR' },
    { label: 'Predictive ML', value: 'Active', subtext: 'Classification & Regression' },
    { label: 'Certifications', value: '6', subtext: 'Oracle, Adobe, Tata, Deloitte, TutorialsPoint, InternPe' }
  ],

  projects: [
    {
      id: 'mlops-autonomous-data-agent-mcp',
      title: 'MLOps & Autonomous Data Agent with MCP',
      category: 'AI / Machine Learning',
      subtitle: 'AI/ML platform with an MCP server for VS Code, Cursor, and Claude Desktop.',
      description: 'AI/ML platform with an MCP server for VS Code, Cursor, and Claude Desktop. Automates dataset profiling, preprocessing, model training, evaluation, and RAG-based analysis.',
      longDescription: 'Built an AI/ML platform with an MCP server for VS Code, Cursor, and Claude Desktop to automate dataset profiling, preprocessing, model training, evaluation, and RAG-based analysis. The workflow combines automated ML pipelines, task orchestration, vector retrieval, and business-facing HTML and Streamlit reporting artifacts.',
      highlights: [
        'Automated dataset profiling and preprocessing',
        'ML model training and evaluation',
        'Hyperparameter tuning',
        'Random Forest, Gradient Boosting, and MLP models',
        'ChromaDB-based vector search and RAG',
        'Local LLM inference using Ollama',
        'Automated confusion matrices and HTML reports',
        'Streamlit dashboard generation'
      ],
      metrics: [
        { label: 'MCP Tools', value: '9 registered' },
        { label: 'Transport', value: 'stdio / JSON-RPC' },
        { label: 'Clients', value: 'VS Code / Cursor / Claude' },
        { label: 'Vector Store', value: 'ChromaDB' }
      ],
      technologies: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'ChromaDB', 'RAG', 'Ollama', 'FastMCP', 'Streamlit', 'Matplotlib', 'Seaborn'],
      githubUrl: 'https://github.com/abinash123hg/agentic-mlops-mcp-engine.git',
      image: '/assets/projects/mlops.avif',
      featured: true,
      color: '#007aff',
      iconName: 'Sparkles',
      caseStudy: {
        summary: 'An AI/ML platform using MCP-backed automation for dataset profiling, model experimentation, evaluation, and grounded RAG analysis across real workflow artifacts.',
        contextProblem: 'Machine learning teams need a repeatable path from raw data to model evaluation, with clear reproducibility and AI-first tooling that can coordinate data preparation, model training, and artifact generation across local and code-centric workflows.',
        role: 'Solo AI/ML Engineer: Designed an MCP-enabled automation workflow for profiling data, training and evaluating model families, and generating product-facing analytical reports and dashboards.',
        architecturePoints: [
          { label: 'MCP Automation Layer', detail: 'Connects IDE-oriented tooling and agentic workflow handoffs for dataset inspection, environment setup, task orchestration, and report generation.' },
          { label: 'MLOps Pipeline Layer', detail: 'Automates profiling, preprocessing, feature preparation, model training, hyperparameter tuning, and evaluation report generation.' },
          { label: 'RAG & Analytics Layer', detail: 'Uses ChromaDB vector-search workflows and local Ollama inference for grounded RAG-based data analysis and report synthesis.' }
        ],
        ragDecisions: {
          ingestionChunking: 'Document and dataset metadata are organized into traceable profiles that preserve context for model experiments, evaluation artifacts, and RAG analysis outputs.',
          embeddingVectorDb: 'ChromaDB stores vector representations for retrieval and analytical grounding across project artifacts and reporting workflows.',
          retrievalStrategy: 'Similarity search and contextual retrieval power grounded analysis across the model and dataset workflow artifacts.',
          promptStreamingStrategy: 'Structured AI-assisted report generation and retrieval flows are coordinated through MCP and local model execution primitives.'
        },
        challengesTradeoffs: [
          { challenge: 'Creating a reliable end-to-end ML workflow from unstructured raw data to reproducible evaluation artifacts', solution: 'Implemented automated dataset profiling, preprocessing stages, and model evaluation reports as a unified MLOps workflow.', tradeoff: 'Workflow automation prioritizes reproducibility and evaluation quality over one-off exploratory flexibility.' },
          { challenge: 'Keeping model experimentation explainable and grounded', solution: 'Added confusion matrices, HTML reports, and vector-backed RAG analysis for observation and interpretation.', tradeoff: 'More structured reporting increases workflow complexity but improves trust and traceability.' }
        ],
        resultsImpact: [
          { metric: 'MCP', label: 'Workflow Integration', businessOutcome: 'Connected AI/ML automation across VS Code, Cursor, and Claude Desktop-oriented task flows.' },
          { metric: 'ChromaDB', label: 'Vector Retrieval', businessOutcome: 'Grounded RAG analysis over project knowledge and dataset context.' },
          { metric: 'Ollama', label: 'Local LLM', businessOutcome: 'Supports privacy-friendly and local execution patterns for automated analysis.' }
        ],
        evalFramework: [
          { name: 'Model Evaluation', score: 'Automated', methodology: 'Confusion matrices, reports, and metric monitoring across model runs.' },
          { name: 'Retrieval Grounding', score: 'ChromaDB', methodology: 'Vector retrieval and RAG context selection for analytical reasoning.' },
          { name: 'Workflow Automation', score: 'MCP', methodology: 'Task orchestration through structured local and IDE-integrated AI agent flows.' }
        ]
      }
    },
    {
      id: 'doculens-vision-rag',
      title: 'Retrieval-Augmented Vision AI Assistant (DocuLens)',
      category: 'LLM & RAG Systems',
      subtitle: 'Fully local RAG question-answering over PDFs and scanned images, with page-level citations and a strict refusal path.',
      description: 'A document Q&A system that runs entirely offline. PyMuPDF reads native PDF text, Tesseract OCR transcribes scans and images and pdfplumber picks up tables; chunks are embedded with nomic-embed-text into a FAISS index, and qwen2.5:3b through Ollama answers only from the retrieved evidence — or refuses when the evidence is not there.',
      longDescription: 'Built a retrieval-augmented vision assistant that answers questions over mixed document sets (born-digital PDFs, scanned pages, images and tables) with no cloud API and no API key. Extraction is routed per page type, chunks keep their page number through indexing, retrieval runs dense FAISS similarity search with a reranking stage, and generation is gated: if no chunk clears the similarity threshold the model is never called and the system returns a fixed refusal. Every multi-digit figure in a draft answer must appear in the retrieved evidence or the draft is rejected.',
      highlights: [
        'Native PDF pages come from the text layer and never pass through OCR',
        'Scanned pages and images are transcribed with Tesseract, tables with pdfplumber',
        'Dense embedding retrieval with a lightweight reranking step before the prompt is built',
        'Page-level citations are assembled server-side from the retrieved sections, so page numbers cannot be invented',
        'Every multi-digit figure in a draft answer must appear in the evidence or the draft is rejected',
        'When no chunk clears the similarity threshold the model is never called and the system refuses'
      ],
      metrics: [
        { label: 'Runtime', value: '100% local' },
        { label: 'Answer model', value: 'qwen2.5:3b' },
        { label: 'Embedding model', value: 'nomic-embed-text' },
        { label: 'Vector index', value: 'FAISS' }
      ],
      technologies: ['Python', 'FastAPI', 'RAG', 'FAISS', 'Ollama', 'nomic-embed-text', 'qwen2.5:3b', 'PyMuPDF', 'Tesseract OCR', 'pdfplumber', 'HTML/CSS/JavaScript'],
      githubUrl: 'https://github.com/abinash123hg/retrieval-augmented-vision-ai-assistant',
      featured: true,
      color: '#10b981',
      iconName: 'ScanText',
      caseStudy: {
        summary: 'An offline document Q&A system that answers only from retrieved evidence, cites real page numbers, verifies every number against the source, and refuses when the evidence is not there.',
        contextProblem: 'A small local language model answering over mixed PDFs and scans will happily produce fluent, wrong answers: OCR scrambles born-digital text, citations can be invented, and numbers can be hallucinated. The challenge was to keep a 3-billion-parameter local model from inventing facts without a cloud API and without fine-tuning, while still giving a reviewer an answer traceable to a specific page.',
        role: 'Solo AI/ML Engineer: built the document extraction and routing layer, the chunking and FAISS indexing pipeline, the retrieval and reranking stages, the grounding prompt and verification gates, and the FastAPI backend behind the browser frontend.',
        architecturePoints: [
          { label: 'Extraction & Routing', detail: 'PDF or image upload kept isolated per document. Native text layers read with PyMuPDF, tables with pdfplumber, scans and images transcribed with Tesseract OCR.' },
          { label: 'Chunking & Indexing', detail: 'Text chunked with page numbers carried through so every chunk keeps its source, embedded with nomic-embed-text and stored in a FAISS vector index.' },
          { label: 'Retrieval & Reranking', detail: 'FAISS similarity search followed by a reranking stage; if no chunk clears the similarity threshold the pipeline stops and refuses instead of prompting the model.' },
          { label: 'Grounded Generation & Verification', detail: 'qwen2.5:3b on Ollama answers from the retrieved evidence under a 16-rule grounding prompt, then numeric verification and server-side page citations before the answer is returned.' }
        ],
        ragDecisions: {
          ingestionChunking: 'Page-aware chunking: extraction is routed by page type (text layer, scan, table) and each chunk keeps the page number it came from so citations stay traceable.',
          embeddingVectorDb: 'nomic-embed-text embeddings run locally through Ollama and stored in a FAISS dense index — no hosted embedding API and no keys.',
          retrievalStrategy: 'Dense FAISS similarity search with a reranking step before prompt assembly, plus a similarity threshold that triggers refusal instead of a weak answer.',
          promptStreamingStrategy: 'A 16-rule grounding prompt restricts the model to retrieved evidence; draft answers then pass numeric verification, and citations are attached server-side rather than generated by the model.'
        },
        challengesTradeoffs: [
          { challenge: 'OCR degrades accuracy on PDFs that already carry a clean text layer', solution: 'Route each page by type: PyMuPDF for native text, Tesseract only for scans and images, pdfplumber for tables.', tradeoff: 'Routing adds per-page inspection logic, but born-digital documents keep exact text and scans still get handled.' },
          { challenge: 'A local 3B model invents numbers and page references when evidence is thin', solution: 'Layered controls — evidence gating, a 16-rule grounding prompt, numeric verification against the evidence, server-side citations and a fixed refusal sentence.', tradeoff: 'The system declines some answerable questions when retrieval is weak. Refusing was chosen over guessing, and the repository documents hallucination as reduced, not eliminated.' }
        ],
        resultsImpact: [
          { metric: '0', label: 'External API Calls', businessOutcome: 'Extraction, embedding, retrieval and generation all run on the local machine, so documents never leave it.' },
          { metric: '5', label: 'Layered Hallucination Controls', businessOutcome: 'Evidence gating, grounding prompt, numeric verification, server-side citations and refusal.' },
          { metric: 'Page-level', label: 'Traceable Citations', businessOutcome: 'Answers arrive with source pages assembled server-side, so a reviewer can check each claim.' }
        ],
        evalFramework: [
          { name: 'Offline Answer Harness', score: 'evaluation/evaluate.py', methodology: 'Scores answers against fixed question sets over generated reports, invoices, catalogues and a maintenance manual.' },
          { name: 'API Tests', score: 'pytest', methodology: 'pytest suite covering the FastAPI routes.' },
          { name: 'Grounding Behaviour', score: 'Refusal path', methodology: 'Checked that low-similarity queries return the refusal sentence without calling the model, and that numbers absent from evidence are rejected.' }
        ]
      }
    },
    {
      id: 'handwriting-document-agent',
      title: 'Document Understanding Agent for Handwritten Text',
      category: 'AI / Machine Learning',
      subtitle: 'Private, offline document Q&A that reads handwritten pages with TrOCR, gated by OCR confidence and claim-by-claim verification.',
      description: 'A local document Q&A agent built around handwriting recognition. Pages are preprocessed (binarize, deskew, line segmentation), read by TrOCR for handwriting and Tesseract for printed scans, indexed in ChromaDB, retrieved through dense + BM25 + cross-encoder reranking, and answered claim by claim with cited excerpts. No API key appears anywhere in the repository.',
      longDescription: 'Engineered a private document-understanding pipeline for handwritten and printed pages. Each page is routed to the cheapest reliable reader first — an existing text layer to PyMuPDF, a printed scan to Tesseract, and only a failed Tesseract attempt to TrOCR. Recognized text is normalized, chunked and indexed in ChromaDB; retrieval fuses dense and BM25 candidates with Reciprocal Rank Fusion and reranks them with an ms-marco cross-encoder. Answers are generated claim by claim against the retrieved excerpts, with OCR confidence gating and per-claim verification deciding whether the system answers or refuses.',
      highlights: [
        'Routing is decided per page: a real text layer goes to PyMuPDF, a printed scan to Tesseract, and only a failed Tesseract attempt reaches TrOCR',
        'A standalone image is read by both engines and stored as two page records, so the printed and handwritten halves are both kept',
        'Reciprocal Rank Fusion merges dense ChromaDB and BM25 candidates before an ms-marco cross-encoder reranks them relative to the best score',
        'Repeated header, footer and URL-only lines are dropped before indexing so boilerplate cannot be retrieved and cited',
        'Whole-document requests skip ranking and take one chunk from each equal slice of the document in reading order',
        'Eight independent hallucination blocks, each covered by a test, including stale-vector purge and OCR confidence gating'
      ],
      metrics: [
        { label: 'Handwriting model', value: 'TrOCR base' },
        { label: 'Synthetic page CER', value: '0.017' },
        { label: 'Retrieval', value: 'Dense + BM25 + RRF' },
        { label: 'API keys', value: 'None — offline' }
      ],
      technologies: ['Python', 'FastAPI', 'PyTorch', 'TrOCR', 'Tesseract OCR', 'PyMuPDF', 'OpenCV', 'ChromaDB', 'BM25', 'Cross-Encoder Reranking', 'Sentence-Transformers', 'RAG'],
      githubUrl: 'https://github.com/abinash123hg/document-understanding-agent',
      featured: true,
      color: '#8b5cf6',
      iconName: 'PenTool',
      caseStudy: {
        summary: 'An offline document agent that reads handwritten pages with TrOCR, retrieves through hybrid dense + BM25 search with cross-encoder reranking, and verifies answers claim by claim before citing them.',
        contextProblem: 'Handwriting breaks naive OCR pipelines, and TrOCR is slow enough that running it on every page of a scan is impractical. The harder problem was trust: a recognition error becomes a confident wrong answer unless the pipeline gates on OCR confidence and checks each claim against the source.',
        role: 'Solo AI/ML Engineer: implemented the page routing and preprocessing pipeline, the TrOCR and Tesseract recognition stages, ChromaDB indexing, hybrid retrieval with RRF fusion and cross-encoder reranking, and the per-claim verification layer with its test suite.',
        architecturePoints: [
          { label: 'Page Routing & Preprocessing', detail: 'Image loading and per-page routing, then binarization, deskewing and line segmentation before recognition.' },
          { label: 'Recognition', detail: 'TrOCR-base reads handwritten lines; Tesseract handles printed scans; PyMuPDF covers pages that already carry a text layer.' },
          { label: 'Indexing & Hybrid Retrieval', detail: 'Normalized text chunked and embedded into ChromaDB; dense and BM25 candidates merged by Reciprocal Rank Fusion, then reranked by an ms-marco cross-encoder.' },
          { label: 'Verification & Answers', detail: 'OCR confidence gating plus claim-by-claim verification against retrieved excerpts; each accepted claim is returned with a citation, otherwise the system refuses.' }
        ],
        ragDecisions: {
          ingestionChunking: 'Recognized text is normalized, boilerplate (repeated headers, footers, URL-only lines) is stripped, and remaining content is chunked per page record so printed and handwritten readings stay separate.',
          embeddingVectorDb: 'Sentence-Transformers embeddings stored in ChromaDB, with a stale-vector purge covered by its own test so removed content cannot still be retrieved.',
          retrievalStrategy: 'Dense ChromaDB candidates and BM25 lexical candidates fused with Reciprocal Rank Fusion, then an ms-marco cross-encoder reranks the merged list relative to the best score. Whole-document queries bypass ranking and sample one chunk per equal slice in reading order.',
          promptStreamingStrategy: 'Generation is per claim rather than per draft: each claim is verified against retrieved evidence before it is accepted, with citations attached to the claims that pass.'
        },
        challengesTradeoffs: [
          { challenge: 'TrOCR costs roughly 11 seconds for a five-line handwritten page and about three minutes for a printed one, so a 40-page scan left on the handwriting path would run for hours', solution: 'Try Tesseract first and reach TrOCR only when it fails, with an OCR page cap on the handwriting path.', tradeoff: 'Printed content loses the chance at TrOCR-level accuracy in exchange for tractable runtime.' },
          { challenge: 'Whole-draft verification discarded an answer as soon as one part of it was wrong', solution: 'Split verification to run claim by claim so a partially correct answer keeps its supported claims.', tradeoff: 'More verification calls per answer, and the system still refuses entirely when no claim is supported.' }
        ],
        resultsImpact: [
          { metric: '0.017', label: 'Synthetic Page CER', businessOutcome: 'On the shipped synthetic handwriting page: 5 of 5 lines segmented, 0.017 character error rate, 0.204 word error rate, 0.993 mean token confidence.' },
          { metric: '6 → 11-12 / 19', label: 'Answered Questions', businessOutcome: 'Per-claim verification replaced whole-draft verification and lifted answered questions on a 13-page scanned deck, with 0 answers carrying page-layout junk (previously 3 of 13).' },
          { metric: 'None', label: 'API Keys Required', businessOutcome: 'Recognition, embedding, retrieval and generation all run offline, so private documents stay on the machine.' }
        ],
        evalFramework: [
          { name: 'Handwriting Accuracy', score: 'CER / WER', methodology: 'tools/evaluate_handwriting.py measures character and word error rate on synthetic handwriting pages. No accuracy number is claimed for real human handwriting because none has been measured against a transcript.' },
          { name: 'Pipeline & API Tests', score: 'pytest', methodology: 'Separate pytest suites for the FastAPI surface and the document pipeline, including the eight hallucination blocks.' },
          { name: 'Answer Coverage', score: '19-question set', methodology: 'Answered-question count tracked on a 13-page scanned deck before and after the per-claim verification change.' }
        ]
      }
    }
  ],

  certificates: [
    {
      id: 'cert-oracle-agentic',
      title: 'Oracle Agentic AI Certified Foundations Associate',
      issuer: 'Oracle University',
      date: 'August 17, 2026',
      credentialId: '103519150AAI26OFA',
      verificationUrl: 'https://catalog-education.oracle.com',
      badge: 'Oracle Certified',
      category: 'Cloud & AI',
      description: 'Oracle Certified Foundations Associate — Certificate of Recognition for the Agentic AI program, covering autonomous agent design, OCI generative AI services, structured tool calling, and agentic planning.',
      skills: ['Agentic AI Workflows', 'Oracle Cloud (OCI)', 'Autonomous AI Agents', 'LLM Orchestration', 'Enterprise AI Ops'],
      imageSrc: 'assets/certifications/oracle_page-0001.jpg'
    },
    {
      id: 'cert-adobe-ai-essentials',
      title: 'AI Essentials for Marketers: Mindset, Use Cases and Workflows',
      issuer: 'Adobe',
      date: 'September 1, 2026',
      verificationUrl: 'https://learning.adobe.com',
      badge: 'Adobe Certified',
      category: 'Cloud & AI',
      description: 'Adobe Certificate of Completion for "AI essentials for marketers: mindset, use cases and workflows", issued 1 September 2026, covering foundational AI mindset, enterprise use cases, prompt strategies, and generative workflows.',
      skills: ['Generative AI Workflows', 'Prompt Design', 'Adobe AI Ecosystem', 'Marketing Automation'],
      imageSrc: 'assets/certifications/Adobe.jpg'
    },
    {
      id: 'cert-tata-genai',
      title: 'GenAI Powered Data Analytics Job Simulation',
      issuer: 'Tata / Forage',
      date: 'August 12, 2026',
      credentialId: '6a7c8a233266dbc982059c85',
      verificationUrl: 'https://forage.com/verify/6a7c8a233266dbc982059c85',
      badge: 'Tata Job Simulation',
      category: 'Data Analytics',
      description: 'Completed practical enterprise simulation tasks including exploratory data analysis and risk profiling, predicting delinquency with AI models, business storytelling for collections strategy, and implementing an AI-driven collections system.',
      skills: ['Exploratory Data Analysis', 'Delinquency AI Modeling', 'Business Reporting', 'Data Storytelling'],
      imageSrc: 'assets/certifications/GenAI Powered Data Analytics Job Simulation_page-0001.jpg'
    },
    {
      id: 'cert-deloitte-analytics',
      title: 'Deloitte Data Analytics Job Simulation',
      issuer: 'Deloitte / Forage',
      date: 'August 14, 2026',
      credentialId: '6a7f3098aa694bdf89596229',
      verificationUrl: 'https://forage.com/verify/6a7f3098aa694bdf89596229',
      badge: 'Deloitte Job Simulation',
      category: 'Data Analytics',
      description: 'Completed hands-on practical data simulation covering forensic technology datasets, data cleansing pipelines, forensic analytics, risk modeling, and executive stakeholder presentation.',
      skills: ['Forensic Technology', 'Data Analysis', 'Risk Quantification', 'Corporate Data Integrity'],
      imageSrc: 'assets/certifications/deloitte_page-0001.jpg'
    },
    {
      id: 'cert-skill-india-inventory',
      title: 'AI-Powered Smart Inventory Management System using Python',
      issuer: 'TutorialsPoint Academy',
      date: 'July 29, 2026',
      credentialId: 'TP-1OTGS7EX',
      verificationUrl: 'https://verify.tutorialspoint.com',
      badge: 'TutorialsPoint Verified',
      category: 'Industry Training',
      description: 'Certificate of Completion dated 29 July 2026 for the AI-powered smart inventory management system course in Python, covering inventory data analysis, pattern detection and workflow automation. Verifiable at verify.tutorialspoint.com with number TP-1OTGS7EX.',
      skills: ['Python', 'Inventory Data Analysis', 'Pattern Detection', 'Workflow Automation'],
      imageSrc: 'assets/certifications/internship_tutorialspoint_page-0001.jpg'
    },
    {
      id: 'cert-internpe-data-analyst',
      title: 'Internship Completion Certificate — AI/ML Intern',
      issuer: 'InternPe',
      date: 'September 6, 2026',
      credentialId: 'IPI#87258',
      verificationUrl: 'https://internpe.in/verify.html',
      badge: 'InternPe Internship',
      category: 'Industry Training',
      description: 'InternPe internship completion certificate (CID IPI#87258) for 10 August – 06 September 2026. Domain: AI & Machine Learning + Data Science & Analytics, covering exploratory analysis and machine learning workflows.',
      skills: ['AI & Machine Learning', 'Data Science & Analytics', 'Exploratory Data Analysis', 'Predictive Modeling'],
      imageSrc: 'assets/certifications/internpay.png'
    }
  ],

  education: [
    {
      id: 'edu-btech',
      degree: 'B.Tech in Computer Science & Engineering (AI & ML Specialization)',
      institution: 'Centurion University of Technology and Management (CUTM)',
      location: 'Bhubaneswar, Odisha, India',
      score: '9.01 / 10.0',
      scoreLabel: 'CGPA',
      period: 'August 2024 - Present',
      highlights: [
        'Specialization in Artificial Intelligence and Machine Learning',
        'Focus areas: RAG architectures, deep learning, natural language processing, OCR & document AI, data structures'
      ]
    },
    {
      id: 'edu-intermediate',
      degree: 'Higher Secondary School Certificate (+2 Science)',
      institution: 'Royal Higher Secondary Education, Bhubaneswar',
      location: 'Bhubaneswar, Odisha',
      score: '78%',
      scoreLabel: 'Percentage',
      period: 'August 2022 - February 2024',
      highlights: [
        'Mathematics and Computer Science foundation'
      ]
    },
    {
      id: 'edu-matric',
      degree: 'Matriculation',
      institution: 'Maa Pandarshila High School, Narendrapur',
      location: 'Kendrapara, Odisha',
      score: 'Completed',
      scoreLabel: 'Result',
      period: 'September 2021 - February 2022',
      highlights: [
        'Built an early foundation in logical data analysis and technical problem-solving'
      ]
    }
  ],

  experience: [
    {
      id: 'exp-internpe',
      role: 'AI/ML Intern',
      company: 'InternPe',
      location: 'Bhubaneswar',
      period: 'August - September 2026 (4-Week Program)',
      type: 'Internship',
      offerId: 'IPI#87258',
      responsibilities: [
        '4-week AI/ML internship running 10 August – 06 September 2026 (Offer ID: IPI#87258)',
        'Build end-to-end data preprocessing and exploratory data analysis workflows',
        'Build an IPL match predictor using preprocessing, feature engineering, and one-hot encoding',
        'Develop used-car price regression and diabetes risk prediction models',
        'Use Python, Pandas, NumPy, Scikit-learn, Matplotlib, Seaborn, and Google Colab'
      ],
      skills: ['Python', 'Neural Networks', 'Scikit-Learn', 'Pandas', 'NumPy', 'EDA', 'Predictive Modeling']
    },
    {
      id: 'exp-tutorialspoint',
      role: 'AI-Powered Smart Inventory Management System — 6-Week Training',
      company: 'TutorialsPoint Academy',
      location: 'Remote',
      period: 'May - July 2026',
      type: 'Training Program',
      responsibilities: [
        'Completed a 6-week intensive training program building an AI-powered inventory management system in Python',
        'Covered inventory data analysis, pattern detection and workflow automation',
        'Certificate of Completion dated 29 July 2026, verifiable at verify.tutorialspoint.com (Certificate No. TP-1OTGS7EX)'
      ],
      skills: ['Python', 'Data Analysis', 'Pattern Detection', 'Workflow Automation']
    }
  ],

  skills: [
    {
      name: 'Programming & Foundations',
      color: '#007AFF',
      icon: 'Code2',
      skills: [
        { name: 'Python', level: 95, tag: 'Core' },
        { name: 'SQL', level: 80 },
        { name: 'Java', level: 65 },
        { name: 'C/C++', level: 65 },
        { name: 'Git & GitHub', level: 80 },
        { name: 'REST APIs', level: 80 }
      ]
    },
    {
      name: 'Data Analysis & Visualization',
      color: '#34C759',
      icon: 'BarChart3',
      skills: [
        { name: 'Pandas & NumPy', level: 95, tag: 'Core' },
        { name: 'Exploratory Data Analysis', level: 95, tag: 'Core' },
        { name: 'Data Cleaning', level: 80 },
        { name: 'Statistical Analysis', level: 80 },
        { name: 'Matplotlib', level: 80 },
        { name: 'Seaborn', level: 80 },
        { name: 'Streamlit', level: 80 }
      ]
    },
    {
      name: 'Machine Learning',
      color: '#AF52DE',
      icon: 'Cpu',
      skills: [
        { name: 'Scikit-learn', level: 95, tag: 'Core' },
        { name: 'Random Forest', level: 95, tag: 'Core' },
        { name: 'Predictive Modeling', level: 80 },
        { name: 'Feature Engineering', level: 80 },
        { name: 'Model Evaluation', level: 80 },
        { name: 'Neural Networks', level: 80 },
        { name: 'PyTorch', level: 80 }
      ]
    },
    {
      name: 'LLM, RAG & OCR',
      color: '#FF9500',
      icon: 'Sparkles',
      skills: [
        { name: 'Retrieval-Augmented Generation (RAG)', level: 95, tag: 'Core' },
        { name: 'FAISS', level: 95, tag: 'Core' },
        { name: 'Ollama (Local LLMs)', level: 95, tag: 'Core' },
        { name: 'Hallucination Prevention', level: 95, tag: 'Core' },
        { name: 'TrOCR (Handwriting)', level: 80, tag: 'OCR' },
        { name: 'ChromaDB', level: 80 },
        { name: 'Embedding Models', level: 80 },
        { name: 'BM25 Retrieval', level: 80 },
        { name: 'Cross-Encoder Reranking', level: 80 },
        { name: 'Tesseract OCR', level: 80 },
        { name: 'PyMuPDF', level: 80 }
      ]
    },
    {
      name: 'Backend & AI Agents',
      color: '#0A84FF',
      icon: 'Layers',
      skills: [
        { name: 'FastAPI', level: 95, tag: 'Backend' },
        { name: 'Model Context Protocol (FastMCP)', level: 80, tag: 'Agents' },
        { name: 'AI Agents & Tool Calling', level: 80 },
        { name: 'React', level: 65 }
      ]
    },
    {
      name: 'Databases & Tools',
      color: '#5AC8FA',
      icon: 'Database',
      skills: [
        { name: 'MySQL', level: 80 },
        { name: 'SQLite', level: 80 },
        { name: 'Jupyter Notebook', level: 80 },
        { name: 'Google Colab', level: 80 },
        { name: 'VS Code', level: 80 }
      ]
    },
    {
      name: 'Soft Skills',
      color: '#FF2D55',
      icon: 'Zap',
      skills: [
        { name: 'Problem Solving', level: 95, tag: 'Core' },
        { name: 'Self-Learning & Curiosity', level: 95 },
        { name: 'Communication & Presentation', level: 80 },
        { name: 'Consistency & Discipline', level: 80 },
        { name: 'Teamwork & Collaboration', level: 80 },
        { name: 'Time Management', level: 80 }
      ]
    }
  ],

  media: [
    {
      id: 'photo-1',
      title: 'Urban Architecture & Skyline',
      category: 'Photography',
      type: 'image',
      thumbnail: 'assets/photos/123760.jpg',
      mediaUrl: 'assets/photos/123760.jpg',
      description: 'Striking metropolitan architectural geometry captured with dramatic dynamic range and perspective.',
      favorite: true,
      year: '2026'
    },
    {
      id: 'photo-2',
      title: 'Nature & Landscape Focus',
      category: 'Photography',
      type: 'image',
      thumbnail: 'assets/photos/1566397.jpg',
      mediaUrl: 'assets/photos/1566397.jpg',
      description: 'Lush natural landscape highlighting tranquility, natural light, and organic depth.',
      favorite: false,
      year: '2026'
    },
    {
      id: 'photo-3',
      title: 'Minimalist Workspace & Code',
      category: 'Photography',
      type: 'image',
      thumbnail: 'assets/photos/250542.jpg',
      mediaUrl: 'assets/photos/250542.jpg',
      description: 'Clean engineer workstation aesthetic optimized for high-velocity software development.',
      favorite: true,
      year: '2026'
    },
    {
      id: 'photo-4',
      title: 'AI Neural Lab Aesthetics',
      category: 'Photography',
      type: 'image',
      thumbnail: 'assets/photos/26640376.jpg',
      mediaUrl: 'assets/photos/26640376.jpg',
      description: 'Atmospheric laboratory setting exploring generative intelligence and machine learning experimentation.',
      favorite: false,
      year: '2026'
    },
    {
      id: 'photo-5',
      title: 'Cyberpunk Neon Horizon',
      category: 'Photography',
      type: 'image',
      thumbnail: 'assets/photos/295657.jpg',
      mediaUrl: 'assets/photos/295657.jpg',
      description: 'High-contrast nocturnal streetscape bathed in vibrant magenta and cyan illumination.',
      favorite: true,
      year: '2026'
    },
    {
      id: 'photo-6',
      title: 'Atmospheric Sunset Horizon',
      category: 'Photography',
      type: 'image',
      thumbnail: 'assets/photos/38598.jpg',
      mediaUrl: 'assets/photos/38598.jpg',
      description: 'Warm twilight gradient capturing evening reflections and golden hour tones.',
      favorite: false,
      year: '2026'
    },
    {
      id: 'photo-7',
      title: 'Modern Architecture Perspective',
      category: 'Photography',
      type: 'image',
      thumbnail: 'assets/photos/4512060.jpg',
      mediaUrl: 'assets/photos/4512060.jpg',
      description: 'Contemporary facade lines and structural elegance photographed under crisp daylight.',
      favorite: false,
      year: '2026'
    },
    {
      id: 'photo-8',
      title: 'Geometric Symmetry & Glass',
      category: 'Photography',
      type: 'image',
      thumbnail: 'assets/photos/4512081.jpg',
      mediaUrl: 'assets/photos/4512081.jpg',
      description: 'Intricate glass reflections and mathematical symmetry in modern urban infrastructure.',
      favorite: true,
      year: '2026'
    },
    {
      id: 'photo-9',
      title: 'Creative Studio Lighting',
      category: 'Photography',
      type: 'image',
      thumbnail: 'assets/photos/7310.jpg',
      mediaUrl: 'assets/photos/7310.jpg',
      description: 'Controlled studio lighting and deep cinematic shadow contrast.',
      favorite: false,
      year: '2026'
    },
    {
      id: 'm-1',
      title: 'Breaking Bad',
      category: 'Movies & Series',
      type: 'image',
      thumbnail: 'breakingbad.jpg',
      mediaUrl: 'breakingbad.jpg',
      description: 'Masterpiece crime drama tracking Walter White\'s transformation into Heisenberg.',
      favorite: true,
      year: '2008–2013'
    },
    {
      id: 'm-3',
      title: 'The Boys',
      category: 'Movies & Series',
      type: 'image',
      thumbnail: 'assets/favorites/The Boys.jpg',
      mediaUrl: 'assets/favorites/The Boys.jpg',
      description: 'Sharp, satirical deconstruction of corporate superhero monopolies.',
      favorite: true,
      year: '2019–Present'
    },
    {
      id: 'm-4',
      title: 'Money Heist (La Casa de Papel)',
      category: 'Movies & Series',
      type: 'image',
      thumbnail: 'assets/favorites/Money Heist.jpg',
      mediaUrl: 'assets/favorites/Money Heist.jpg',
      description: 'High-stakes tactical heist drama engineered by The Professor.',
      favorite: true,
      year: '2017–2021'
    },
    {
      id: 'm-5',
      title: 'Dark',
      category: 'Movies & Series',
      type: 'image',
      thumbnail: 'assets/favorites/Dark.jpg',
      mediaUrl: 'assets/favorites/Dark.jpg',
      description: 'Complex deterministic time-travel mystery exploring causality loops.',
      favorite: true,
      year: '2017–2020'
    },
    {
      id: 'm-6',
      title: 'Vikings',
      category: 'Movies & Series',
      type: 'image',
      thumbnail: 'assets/favorites/vikings.jpg',
      mediaUrl: 'assets/favorites/vikings.jpg',
      description: 'Epic historical saga charting Ragnar Lothbrok\'s exploration.',
      favorite: true,
      year: '2013-2020'
    },
    {
      id: 'cert-adobe-ai',
      title: 'Adobe AI Essentials for Marketers Certification',
      category: 'Certificates',
      type: 'image',
      thumbnail: 'assets/certifications/Adobe.jpg',
      mediaUrl: 'assets/certifications/Adobe.jpg',
      description: 'Official credential from Adobe validating generative AI workflows, prompt design strategies, and marketing automation.',
      favorite: true,
      year: '2026'
    },
    {
      id: 'cert-tata-genai',
      title: 'Tata GenAI Powered Data Analytics Certification',
      category: 'Certificates',
      type: 'image',
      thumbnail: 'assets/certifications/GenAI Powered Data Analytics Job Simulation_page-0001.jpg',
      mediaUrl: 'assets/certifications/GenAI Powered Data Analytics Job Simulation_page-0001.jpg',
      description: 'Enterprise credential in exploratory data analysis, delinquency predictive AI modeling, and executive storytelling.',
      favorite: true,
      year: '2026'
    },
    {
      id: 'cert-deloitte-analytics',
      title: 'Deloitte Data Analytics Forensic Certification',
      category: 'Certificates',
      type: 'image',
      thumbnail: 'assets/certifications/deloitte_page-0001.jpg',
      mediaUrl: 'assets/certifications/deloitte_page-0001.jpg',
      description: 'Forensic analytics, corporate data integrity, and high-stakes risk quantification simulation.',
      favorite: true,
      year: '2026'
    },
    {
      id: 'cert-skill-india',
      title: 'TutorialsPoint AI Inventory Management Certificate',
      category: 'Certificates',
      type: 'image',
      thumbnail: 'assets/certifications/internship_tutorialspoint_page-0001.jpg',
      mediaUrl: 'assets/certifications/internship_tutorialspoint_page-0001.jpg',
      description: 'TutorialsPoint Academy Certificate of Completion (TP-1OTGS7EX) for the AI-powered smart inventory management course in Python.',
      favorite: true,
      year: '2026'
    },
    {
      id: 'cert-oracle-agentic',
      title: 'Oracle Agentic AI Certified Foundations Associate',
      category: 'Certificates',
      type: 'image',
      thumbnail: 'assets/certifications/oracle_page-0001.jpg',
      mediaUrl: 'assets/certifications/oracle_page-0001.jpg',
      description: 'Oracle University Certificate of Recognition for the Agentic AI program, covering autonomous agent design and OCI generative AI services.',
      favorite: true,
      year: '2026'
    },
    {
      id: 'cert-internpe',
      title: 'InternPe AI/ML Internship Completion Certificate',
      category: 'Certificates',
      type: 'image',
      thumbnail: 'assets/certifications/internpay.png',
      mediaUrl: 'assets/certifications/internpay.png',
      description: 'InternPe certificate (CID IPI#87258) for the 10 August – 06 September 2026 internship in AI & Machine Learning plus Data Science & Analytics.',
      favorite: true,
      year: '2026'
    }
  ],

  favoriteShows: [
    {
      id: 'breaking-bad',
      title: 'Breaking Bad',
      years: '2008-2013',
      year: '2008-2013',
      creator: 'Vince Gilligan',
      director: 'Vince Gilligan',
      badge: 'Masterpiece',
      posterFileName: 'breakingbad.jpg',
      poster: 'breakingbad.jpg',
      backdrop: 'breakingbad.jpg',
      description: 'A high school chemistry teacher turned methamphetamine producer partners with a former student to secure his family\'s future as he battles terminal cancer.',
      dialogue: 'I am not in danger, Skyler. I am the danger. A guy opens his door and gets shot, and you think that of me? No! I am the one who knocks!',
      viralDialogue: 'I am not in danger, Skyler. I am the danger. A guy opens his door and gets shot, and you think that of me? No! I am the one who knocks!',
      quoteSpeaker: 'Walter White / Heisenberg',
      dialogueCharacter: 'Walter White / Heisenberg',
      imdbRating: '9.5',
      rtRating: '96',
      themeColor: '#16a34a',
      accentGradient: 'from-emerald-950 via-neutral-900 to-black'
    },
    {
      id: 'the-boys',
      title: 'The Boys',
      years: '2019-Present',
      year: '2019-Present',
      creator: 'Eric Kripke',
      director: 'Eric Kripke',
      badge: 'Dark Comedy',
      posterFileName: 'assets/favorites/The Boys.jpg',
      poster: 'assets/favorites/The Boys.jpg',
      backdrop: 'assets/favorites/The Boys.jpg',
      description: 'A group of vigilantes set out to take down corrupt superheroes who abuse their superpowers for personal gain and corporate profit.',
      dialogue: "I'm the Homelander, and I can do whatever the f* I want. No God. The only man in the sky is me.",
      viralDialogue: "I'm the Homelander, and I can do whatever the f* I want. No God. The only man in the sky is me.",
      viralDialogue1: "I'm the Homelander, and I can do whatever the f* I want.",
      viralDialogue2: 'No God. The only man in the sky is me.',
      quoteSpeaker: 'Homelander',
      dialogueCharacter: 'Homelander',
      imdbRating: '8.7',
      rtRating: '98',
      themeColor: '#ef4444',
      accentGradient: 'from-red-950 via-neutral-900 to-black'
    },
    {
      id: 'money-heist',
      title: 'Money Heist (La Casa de Papel)',
      years: '2017-2021',
      year: '2017-2021',
      creator: 'Álex Pina',
      director: 'Álex Pina',
      badge: 'Heist Thriller',
      posterFileName: 'assets/favorites/Money Heist.jpg',
      poster: 'assets/favorites/Money Heist.jpg',
      backdrop: 'assets/favorites/Money Heist.jpg',
      description: 'An unusual group of robbers attempt to carry out the most perfect robbery in Spanish history - stealing 2.4 billion euros from the Royal Mint.',
      dialogue: "Death can be the greatest opportunity of your life. We're not going to rob the money, we're going to print it.",
      viralDialogue: "Death can be the greatest opportunity of your life. We're not going to rob the money, we're going to print it.",
      quoteSpeaker: 'Berlin',
      dialogueCharacter: 'Berlin',
      imdbRating: '8.2',
      rtRating: '91',
      themeColor: '#dc2626',
      accentGradient: 'from-rose-950 via-red-950 to-black'
    },
    {
      id: 'dark',
      title: 'Dark',
      years: '2017-2020',
      year: '2017-2020',
      creator: 'Baran bo Odar & Jantje Friese',
      director: 'Baran bo Odar & Jantje Friese',
      badge: 'Sci-Fi Mystery',
      posterFileName: 'assets/favorites/Dark.jpg',
      poster: 'assets/favorites/Dark.jpg',
      backdrop: 'assets/favorites/Dark.jpg',
      description: 'A family saga with a supernatural twist, set in a German town where the disappearance of two young children exposes relationships among four families and a time travel conspiracy.',
      dialogue: "The end is the beginning, and the beginning is the end. The question isn't where, the question is when.",
      viralDialogue: "The end is the beginning, and the beginning is the end. The question isn't where, the question is when.",
      quoteSpeaker: 'Jonas Kahnwald / Adam',
      dialogueCharacter: 'Jonas Kahnwald / Adam',
      imdbRating: '8.7',
      rtRating: '95',
      themeColor: '#eab308',
      accentGradient: 'from-amber-950 via-neutral-950 to-black'
    },
    {
      id: 'vikings',
      title: 'Vikings',
      years: '2013-2020',
      year: '2013-2020',
      creator: 'Michael Hirst',
      director: 'Michael Hirst',
      badge: 'Epic Drama',
      posterFileName: 'assets/favorites/vikings.jpg',
      poster: 'assets/favorites/vikings.jpg',
      backdrop: 'assets/favorites/vikings.jpg',
      description: 'Vikings transports us to the brutal and mysterious world of Ragnar Lothbrok, a Viking warrior and farmer who yearns to explore and raid the distant shores across the ocean.',
      dialogue: "I hope that one day our gods can become friends. The gods are man's creation, to give answers that they are too afraid to give themselves.",
      viralDialogue: "I hope that one day our gods can become friends. The gods are man's creation, to give answers that they are too afraid to give themselves.",
      quoteSpeaker: 'Ragnar Lothbrok',
      dialogueCharacter: 'Ragnar Lothbrok',
      imdbRating: '8.5',
      rtRating: '93',
      themeColor: '#38bdf8',
      accentGradient: 'from-blue-950 via-slate-900 to-black'
    }
  ],

  videos: [
    {
      id: 'vid-149947',
      title: 'Cinematic Video 01',
      fileName: 'assets/video/149947-797491657_medium.mp4',
      duration: '0:10',
      category: 'Cinematic',
      description: 'High-definition 1080p motion video demonstration.',
      aspectRatio: '16:9',
      accentColor: '#0ea5e9'
    },
    {
      id: 'vid-172475',
      title: 'Cinematic Video 02',
      fileName: 'assets/video/172475-847499816_medium.mp4',
      duration: '0:30',
      category: 'Cinematic',
      description: 'Widescreen landscape and creative motion sequence.',
      aspectRatio: '16:9',
      accentColor: '#10b981'
    },
    {
      id: 'vid-178501',
      title: 'Cinematic Video 03',
      fileName: 'assets/video/178501-860033423_medium.mp4',
      duration: '0:30',
      category: 'Cinematic',
      description: 'Atmospheric visual reel with ambient sound design.',
      aspectRatio: '16:9',
      accentColor: '#8b5cf6'
    },
    {
      id: 'vid-34301',
      title: 'Cinematic Video 04',
      fileName: 'assets/video/34301-400974283_medium.mp4',
      duration: '0:13',
      category: 'Cinematic',
      description: 'High-definition dynamic visual and motion showcase.',
      aspectRatio: '16:9',
      accentColor: '#f59e0b'
    },
    {
      id: 'vid-48569',
      title: 'Cinematic Video 05',
      fileName: 'assets/video/48569-454825064_medium.mp4',
      duration: '0:10',
      category: 'Cinematic',
      description: 'Ultra-high resolution 1440p creative visual showcase.',
      aspectRatio: '16:9',
      accentColor: '#06b6d4'
    }
  ],

  calendarTimeline: [
    {
      id: 'cal-1',
      category: 'Certification',
      title: 'Oracle Agentic AI Certified Foundations Associate',
      date: '17 August 2026',
      time: '10:00 AM',
      description: 'Oracle University Certificate of Recognition, credential 103519150AAI26OFA.',
      color: '#ff3b30'
    },
    {
      id: 'cal-2',
      category: 'Internship',
      title: 'InternPe AI/ML Internship — Completion',
      date: '6 September 2026',
      location: 'Bhubaneswar',
      description: '4-week AI/ML + Data Science internship (10 Aug – 06 Sep 2026), CID IPI#87258.',
      color: '#34c759'
    },
    {
      id: 'cal-3',
      category: 'Certification',
      title: 'Deloitte Data Analytics Job Simulation',
      date: '14 August 2026',
      description: 'Completed the Deloitte Forage simulation on forensic technology datasets.',
      color: '#007aff'
    },
    {
      id: 'cal-4',
      category: 'Certification',
      title: 'Tata GenAI Powered Data Analytics Job Simulation',
      date: '12 August 2026',
      description: 'Completed the Tata Forage simulation covering EDA, delinquency modeling and collections reporting.',
      color: '#5856d6'
    },
    {
      id: 'cal-5',
      category: 'Certification',
      title: 'Adobe AI Essentials for Marketers',
      date: '1 September 2026',
      description: 'Certificate of Completion for "AI essentials for marketers: mindset, use cases and workflows".',
      color: '#ff2d55'
    },
    {
      id: 'cal-6',
      category: 'Certification',
      title: 'TutorialsPoint Smart Inventory Management (Python)',
      date: '29 July 2026',
      description: 'Certificate of Completion TP-1OTGS7EX closing the 6-week training program.',
      color: '#ff9500'
    },
    {
      id: 'cal-7',
      category: 'Internship',
      title: 'InternPe AI/ML Internship — Start',
      date: '10 August 2026',
      location: 'Bhubaneswar',
      description: 'Began the 4-week AI/ML internship (Offer ID IPI#87258).',
      color: '#34c759'
    },
    {
      id: 'cal-8',
      category: 'Education',
      title: 'TutorialsPoint 6-Week Training — Start',
      date: '1 May 2026',
      location: 'Remote',
      description: 'Started the AI-powered smart inventory management system training in Python.',
      color: '#af52de'
    },
    {
      id: 'cal-9',
      category: 'Education',
      title: 'B.Tech CSE (AI & ML) at CUTM',
      date: '1 August 2024',
      location: 'Bhubaneswar, Odisha',
      description: 'Began the B.Tech program specializing in Artificial Intelligence and Machine Learning.',
      color: '#007aff'
    }
  ],

  recruiterSummary: {
    targetRole: 'AI/ML Developer — RAG, Document AI & Predictive Systems',
    location: 'Bhubaneswar, India (Remote-Friendly)',
    status: 'Open to Full-Time Roles & High-Impact Opportunities',
    valueProposition: 'Builds fully local RAG document Q&A systems over PDFs, images and handwritten pages — OCR extraction, FAISS and ChromaDB retrieval, Ollama inference and layered hallucination prevention — plus predictive ML pipelines that run without a cloud API.',
    impactMetrics: [
      { label: 'Handwritten Page Cost', value: '~11 s / 5 lines', detail: 'Measured TrOCR base runtime on a five-line handwritten page; the same page through the printed OCR path takes about three minutes' },
      { label: 'Synthetic Handwriting CER', value: '0.017', detail: 'Measured by tools/evaluate_handwriting.py on the shipped synthetic page (0.204 WER)' },
      { label: 'Answered Questions', value: '6 → 11-12 / 19', detail: 'After replacing whole-draft verification with per-claim verification on a 13-page scanned deck' },
      { label: 'MCP Tools', value: '9 registered', detail: 'FastMCP server exposing the tabular ML lifecycle over stdio' },
      { label: 'External API Keys', value: 'None', detail: 'Extraction, embedding, retrieval and generation all run on the local machine' }
    ],
    domainFocus: [
      {
        id: 'rag',
        title: 'Local RAG & Document AI',
        badge: 'Core Specialty',
        color: '#007AFF',
        description: 'PyMuPDF, Tesseract and pdfplumber extraction routed per page type, page-aware chunking, nomic-embed-text embeddings in FAISS, threshold-gated retrieval, evidence-only answers, server-side citations and a fixed refusal path.',
        skills: ['RAG Pipelines', 'FAISS', 'Ollama', 'PyMuPDF', 'Tesseract OCR', 'Hallucination Prevention']
      },
      {
        id: 'agents',
        title: 'AI Agents & MCP Tooling',
        badge: 'Agentic Workflows',
        color: '#AF52DE',
        description: 'FastMCP server exposing nine MLOps tools over stdio for VS Code, Cursor and Claude Desktop: profiling, imputation, training, 3-fold hyperparameter search, evaluation, ChromaDB retrieval, Ollama inference and report or dashboard artifacts.',
        skills: ['FastMCP', 'Tool Calling', 'ChromaDB', 'Ollama', 'Streamlit']
      },
      {
        id: 'ranking',
        title: 'OCR & Handwriting Recognition',
        badge: 'Document Intelligence',
        color: '#FF9500',
        description: 'Binarize, deskew and line segmentation feeding TrOCR-base for handwriting, Tesseract for printed scans and PyMuPDF for native text, with dense + BM25 retrieval fused by RRF, cross-encoder reranking and OCR confidence gating.',
        skills: ['TrOCR', 'Tesseract OCR', 'OpenCV', 'BM25', 'Cross-Encoder Reranking', 'RRF Fusion']
      },
      {
        id: 'ui',
        title: 'Native-Grade Full-Stack UI',
        badge: 'macOS & iOS HIG',
        color: '#34C759',
        description: 'Pixel-perfect Apple HIG interfaces across desktop windowing systems and mobile springboards, built with React, TypeScript, Tailwind and motion, plus FastAPI-backed demo frontends for the AI projects.',
        skills: ['React', 'TypeScript', 'Tailwind CSS', 'Apple HIG', 'FastAPI']
      }
    ],
    whatIBring: [
        'Builds offline RAG document Q&A systems where citations are assembled server-side and every number must appear in the retrieved evidence',
        'Designs layered hallucination controls — retrieval thresholds, grounding prompts, numeric and per-claim verification, and refusal instead of guessing',
        'Trains and evaluates tabular models with scikit-learn and PyTorch and reports measured accuracy, F1, CER and WER rather than estimates',
        'Ships the work as a working interface: FastAPI backends, Streamlit dashboards, and macOS/iOS-style frontends'
      ],
    ownership3060Days: [
      'Map the existing document or data pipeline and reproduce its current behaviour before changing anything',
      'Add retrieval and answer evaluation harnesses so accuracy, latency and refusal rates are measurable per change',
      'Introduce grounding guardrails — evidence gating, citation assembly and numeric verification — on top of what already ships',
      'Wire model and retrieval outputs into a clean user interface with no exposed keys and no cloud dependency by default',
      'Document every measured result, including the cases where the system refuses or a number is still unverified'
    ],
    targetOpportunities: [
      'AI/ML Developer — RAG & Document AI',
      'AI/ML Engineer (GenAI Systems)',
      'Applied ML Engineer (Predictive Pipelines)',
      'Full-Stack AI Engineer (Python + React)',
      'MLOps & AI Tooling Engineer'
    ],
    pitchText: `Candidate: Abinash Swain
Target Role: AI/ML Developer — RAG, Document AI & Predictive Systems
Location: Bhubaneswar, India (Remote-Friendly)
Status: Open to Full-Time Roles & High-Impact Opportunities (2027 graduate)

Positioning: Builds fully local RAG document Q&A systems over PDFs, images and handwritten pages, plus predictive ML pipelines that run without a cloud API.
Key Projects & Case Studies:
1. Retrieval-Augmented Vision AI Assistant (DocuLens) — PyMuPDF + Tesseract + pdfplumber extraction, nomic-embed-text in FAISS, qwen2.5:3b via Ollama, page citations, numeric verification and strict refusal.
2. Document Understanding Agent for Handwritten Text — TrOCR handwriting pipeline with dense + BM25 + cross-encoder retrieval and claim-by-claim verification; 0.017 CER on the shipped synthetic page, no real-handwriting accuracy claimed.
3. MLOps & Autonomous Data Agent with MCP — FastMCP stdio server with nine tools for profiling, training, tuning, evaluation, ChromaDB RAG and Ollama inference.

Education: B.Tech AI/ML @ Centurion University CUTM (9.01 CGPA)
Certifications: Oracle Agentic AI Certified Foundations Associate, Adobe AI Essentials for Marketers, Tata and Deloitte Data Analytics Job Simulations, TutorialsPoint Smart Inventory (TP-1OTGS7EX), InternPe AI/ML Internship (IPI#87258)

Contact: swainabinash839@gmail.com | Phone: +91-7077475818 | LinkedIn: https://www.linkedin.com/in/abinash-swain-a941a3330/`
  }
};

export const profile = {
  name: portfolioData.name,
  title: portfolioData.title,
  headline: portfolioData.headline,
  avatar: '/assets/images/abinash-profile-384.webp',
  bio: portfolioData.bio,
  location: portfolioData.location,
  email: portfolioData.email,
  phone: portfolioData.phone,
  cgpa: portfolioData.cgpa,
  college: portfolioData.college,
};

