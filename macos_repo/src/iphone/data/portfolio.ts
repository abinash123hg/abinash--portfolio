import { Project, Experience, Education, Certification, SkillCategory, NoteItem, CalendarEvent } from '../types';

export const PORTFOLIO_DATA = {
  personal: {
    name: 'Abinash Swain',
    role: 'AI/ML Developer',
    title: 'AI/ML Developer (RAG, OCR & Machine Learning)',
    targetRole: 'AI/ML Developer — RAG, Document AI & Predictive Systems',
    headline: 'AI/ML Developer building RAG systems, neural-network models, and practical predictive pipelines',
    bio: 'B.Tech Computer Science and Engineering student specializing in Artificial Intelligence and Machine Learning at Centurion University of Technology and Management. I build end-to-end machine learning pipelines, neural-network classifiers, RAG systems, and actionable data products.',
    positioning: 'Building fully local RAG-based document Q&A systems over PDFs, images and handwritten pages — FAISS, ChromaDB, Ollama, OCR and hallucination prevention — plus predictive ML pipelines that run without a cloud API.',
    location: 'Bhubaneswar, Odisha, India',
    locationShort: 'Bhubaneswar, India — Remote-Friendly',
    status: 'Open to Full-Time Roles & High-Impact Opportunities',
    statusBadge: 'Open to Work (2027 / Immediate)',
    college: 'Centurion University of Technology and Management (CUTM)',
    degree: 'B.Tech CSE — AI & ML',
    cgpa: '9.01 / 10.0',
    email: 'swainabinash839@gmail.com',
    phone: '+91-7077475818',
    github: 'https://github.com/abinash123hg',
    linkedin: 'https://www.linkedin.com/in/abinash-swain-a941a3330',
    resumeFileName: 'Abinash-Swain-Resume.pdf',
    primaryAreas: [
      'Local RAG Systems',
      'Document AI & OCR',
      'Handwriting Recognition',
      'Hallucination Prevention',
      'Predictive ML & MLOps',
      'Full-Stack AI Applications'
    ]
  },

  projects: [
    {
      id: 'doculens-vision-rag',
      title: 'Retrieval-Augmented Vision AI Assistant (DocuLens)',
      category: 'LLM & RAG Systems',
      tagline: 'Fully local RAG question-answering over PDFs and scanned images, with page-level citations and a strict refusal path',
      description: 'A document Q&A system that runs entirely offline. PyMuPDF reads native PDF text, Tesseract OCR transcribes scans and images and pdfplumber picks up tables; chunks are embedded with nomic-embed-text into a FAISS index, and qwen2.5:3b through Ollama answers only from the retrieved evidence — or refuses when the evidence is not there.',
      technologies: [
        'Python',
        'FastAPI',
        'RAG',
        'FAISS',
        'Ollama',
        'nomic-embed-text',
        'qwen2.5:3b',
        'PyMuPDF',
        'Tesseract OCR',
        'pdfplumber',
        'HTML/CSS/JavaScript'
      ],
      metrics: [
        { label: 'Runtime', value: '100% local' },
        { label: 'Answer model', value: 'qwen2.5:3b' },
        { label: 'Embedding model', value: 'nomic-embed-text' },
        { label: 'Vector index', value: 'FAISS' }
      ],
      architecture: [
        'PDF or image upload, kept isolated per document',
        'Native text layer read with PyMuPDF, tables with pdfplumber',
        'Scans and images transcribed with Tesseract OCR',
        'Chunking and nomic-embed-text vectorisation',
        'FAISS similarity search with a reranking stage',
        'Grounded prompt answered by qwen2.5:3b on Ollama',
        'Evidence and numeric verification, then citations or refusal'
      ],
      highlights: [
        'Native PDF pages come from the text layer and never pass through OCR',
        'Scanned pages and images are transcribed with Tesseract, tables with pdfplumber',
        'Dense embedding retrieval with a lightweight reranking step before the prompt is built',
        'Page-level citations are assembled server-side from the retrieved sections, so page numbers cannot be invented',
        'Every multi-digit figure in a draft answer must appear in the evidence or the draft is rejected',
        'When no chunk clears the similarity threshold the model is never called and the system refuses'
      ],
      challenges: 'Keeping a 3-billion-parameter local model from inventing facts: no cloud API, no fine-tuning, and still an answer a reviewer can trace back to a specific page.',
      results: 'Five layered hallucination controls — evidence gating, a 16-rule grounding prompt, numeric verification, server-side citations and a fixed refusal sentence. The repository documents these as reducing hallucination, not eliminating it.',
      evaluation: 'Offline evaluation harness (evaluation/evaluate.py) scores answers against fixed question sets over generated reports, invoices, catalogues and a maintenance manual, with pytest covering the FastAPI routes.',
      githubUrl: 'https://github.com/abinash123hg/retrieval-augmented-vision-ai-assistant',
      featured: true
    },
    {
      id: 'handwriting-document-agent',
      title: 'Document Understanding Agent for Handwritten Text',
      category: 'AI / Machine Learning',
      tagline: 'Private, offline document Q&A that reads handwritten pages with TrOCR, gated by OCR confidence and claim-by-claim verification',
      description: 'A local document Q&A agent built around handwriting recognition. Pages are preprocessed (binarize, deskew, line segmentation), read by TrOCR for handwriting and Tesseract for printed scans, indexed in ChromaDB, retrieved through dense + BM25 + cross-encoder reranking, and answered claim by claim with cited excerpts. No API key appears anywhere in the repository.',
      technologies: [
        'Python',
        'FastAPI',
        'PyTorch',
        'TrOCR',
        'Tesseract OCR',
        'PyMuPDF',
        'OpenCV',
        'ChromaDB',
        'BM25',
        'Cross-Encoder Reranking',
        'Sentence-Transformers',
        'RAG'
      ],
      metrics: [
        { label: 'Handwriting model', value: 'TrOCR base' },
        { label: 'Synthetic page CER', value: '0.017' },
        { label: 'Retrieval', value: 'Dense + BM25 + RRF' },
        { label: 'API keys', value: 'None — offline' }
      ],
      architecture: [
        'Image loading and page routing',
        'Preprocessing: binarize, deskew, line segmentation',
        'TrOCR handwriting recognition, Tesseract for printed scans',
        'Text normalisation and chunking',
        'Embedding and ChromaDB indexing',
        'Dense + BM25 retrieval, RRF fusion, cross-encoder rerank',
        'Answer generation with per-claim verification and citations'
      ],
      highlights: [
        'Routing is decided per page: a real text layer goes to PyMuPDF, a printed scan to Tesseract, and only a failed Tesseract attempt reaches TrOCR',
        'A standalone image is read by both engines and stored as two page records, so the printed and handwritten halves are both kept',
        'Reciprocal Rank Fusion merges dense ChromaDB and BM25 candidates before an ms-marco cross-encoder reranks them relative to the best score',
        'Repeated header, footer and URL-only lines are dropped before indexing so boilerplate cannot be retrieved and cited',
        'Whole-document requests skip ranking and take one chunk from each equal slice of the document in reading order',
        'Eight independent hallucination blocks, each covered by a test, including stale-vector purge and OCR confidence gating'
      ],
      challenges: 'TrOCR costs roughly 11 seconds for a five-line handwritten page and about three minutes for a printed one, so a 40-page scan left on the handwriting path would run for hours — which is why Tesseract is tried first and an OCR page cap exists.',
      results: 'On the shipped synthetic handwriting page: 5 of 5 lines segmented, 0.017 character error rate, 0.204 word error rate, 0.993 mean token confidence. Replacing whole-draft verification with per-claim verification moved answered questions from 6 of 19 to 11–12 of 19 on a 13-page scanned deck, with 0 answers carrying page-layout junk (previously 3 of 13).',
      evaluation: 'pytest suites for the API and the pipeline plus tools/evaluate_handwriting.py for CER/WER. No accuracy number is claimed for real human handwriting because none has been measured against a transcript: on one genuine prescription photo TrOCR returned fluent sentences that appear nowhere on the page at 0.09 confidence, the confidence gate removed them all, and the system refused.',
      githubUrl: 'https://github.com/abinash123hg/document-understanding-agent',
      featured: true
    },
    {
      id: 'mlops-agent-mcp',
      title: 'MLOps & Autonomous Data Agent with MCP',
      category: 'AI / Machine Learning',
      tagline: 'Offline Model Context Protocol server that runs the full tabular ML lifecycle from VS Code, Cursor or Claude Desktop',
      description: 'A Python MCP server built on the official FastMCP SDK that exposes nine MLOps tools over stdio: dataset profiling and cleaning, model training and evaluation, hyperparameter search, neural network and deep MLP training, confusion-matrix plots, HTML reports and a generated Streamlit dashboard — all local, with ChromaDB vector search and Ollama inference for grounded analysis.',
      technologies: [
        'Python',
        'FastMCP',
        'Pandas',
        'NumPy',
        'Scikit-learn',
        'ChromaDB',
        'RAG',
        'Ollama',
        'Streamlit',
        'Matplotlib',
        'Seaborn'
      ],
      metrics: [
        { label: 'MCP tools', value: '9 registered' },
        { label: 'Transport', value: 'stdio / JSON-RPC' },
        { label: 'Clients', value: 'VS Code / Cursor / Claude' },
        { label: 'Vector Store', value: 'ChromaDB' }
      ],
      architecture: [
        'Client IDE / Claude Desktop / Cursor',
        'FastMCP server over stdio (JSON-RPC frames only on stdout)',
        'Dataset profiling, imputation and cleaning',
        'Model training — Random Forest, Gradient Boosting, MLP, deep MLP',
        '3-fold cross-validated hyperparameter search',
        'ChromaDB vector store and local Ollama inference',
        '300-DPI confusion matrix, HTML report, generated Streamlit app'
      ],
      highlights: [
        'Nine production MCP tools callable directly from an IDE agent',
        'Stdout is reserved for JSON-RPC frames; all progress logging goes to stderr',
        'Median/mode imputation and one-hot encoding handled inside the profiling tool',
        'Deep MLP with batch normalisation, dropout, L2 regularisation and early stopping',
        'Confusion-matrix heatmaps rendered headless with matplotlib and seaborn at 300 DPI',
        'Emits a ready-to-run Streamlit dashboard and a self-contained HTML report per dataset'
      ],
      challenges: 'An MCP server over stdio cannot print anything to stdout, so training progress, warnings and tracebacks all had to be rerouted to stderr while the JSON-RPC frames stayed parseable.',
      results: 'Dataset profiling, training, evaluation and report artifacts run from a single prompt in the IDE, with no external API and no data leaving the machine.',
      evaluation: 'Tool behaviour is exercised through the documented MCP client setup for VS Code (Cline / Roo Code), Cursor and Claude Desktop; the repository claims no benchmark scores.',
      githubUrl: 'https://github.com/abinash123hg/agentic-mlops-mcp-engine.git',
      image: '/assets/projects/mlops.avif',
      featured: true
    }
  ] as Project[],

  experience: [
    {
      id: 'tutorialspoint',
      company: 'TutorialsPoint Academy',
      role: 'AI-Powered Smart Inventory Management System — 6-Week Training',
      location: 'Remote',
      period: 'May – July 2026',
      responsibilities: [
        'Completed a 6-week intensive training program building an AI-powered inventory management system in Python',
        'Covered inventory data analysis, pattern detection and workflow automation',
        'Certificate of Completion dated 29 July 2026, verifiable at verify.tutorialspoint.com (Certificate No. TP-1OTGS7EX)'
      ],
      skills: [
        'Python',
        'Data Analysis',
        'Pattern Detection',
        'Workflow Automation'
      ]
    },
    {
      id: 'internpe',
      company: 'InternPe',
      role: 'AI/ML Intern',
      location: 'Bhubaneswar',
      period: 'August – September 2026 (4-Week Program)',
      responsibilities: [
        '4-week AI/ML internship running 10 August – 06 September 2026 (Offer ID: IPI#87258)',
        'Build end-to-end data preprocessing and exploratory data analysis workflows',
        'Develop machine-learning classification systems',
        'Build IPL match prediction workflow',
        'Develop used-car price regression',
        'Develop diabetes risk prediction models',
        'Work in Python, Pandas, NumPy, Scikit-learn, Matplotlib, Seaborn and Google Colab'
      ],
      skills: [
        'Python',
        'Neural Networks',
        'Scikit-learn',
        'Pandas',
        'NumPy',
        'EDA',
        'Predictive Modeling'
      ]
    }
  ] as Experience[],

  education: [
    {
      id: 'btech',
      institution: 'Centurion University of Technology and Management (CUTM)',
      degree: 'B.Tech in Computer Science & Engineering',
      specialization: 'Artificial Intelligence & Machine Learning',
      location: 'Bhubaneswar, Odisha, India',
      period: 'August 2024 – Present',
      cgpa: '9.01 / 10.0',
      focus: 'RAG Architectures, Deep Learning, Natural Language Processing, OCR & Document AI, Data Structures'
    },
    {
      id: 'higher-secondary',
      institution: 'Royal Higher Secondary Education, Bhubaneswar',
      degree: 'Higher Secondary School Certificate (+2 Science)',
      period: 'August 2022 – February 2024',
      cgpa: '78%',
      focus: 'Mathematics and Computer Science'
    },
    {
      id: 'matriculation',
      institution: 'Maa Pandarshila High School, Narendrapur',
      degree: 'Matriculation',
      location: 'Kendrapara, Odisha',
      period: 'Completed'
    }
  ] as Education[],

  certifications: [
    {
      id: 'oracle-agentic-ai',
      title: 'Oracle Agentic AI Certified Foundations Associate',
      issuer: 'Oracle University',
      date: '17 August 2026',
      credentialId: '103519150AAI26OFA',
      verificationUrl: 'https://catalog-education.oracle.com',
      skills: ['Agentic Workflows', 'Oracle Cloud Infrastructure', 'Autonomous Agents', 'LLM Planning'],
      accentColor: 'from-red-600 to-amber-600',
      badgeLabel: 'Oracle Certified',
      imageSrc: '/assets/certifications/oracle_page-0001.avif',
      description: 'Oracle Certified Foundations Associate — Certificate of Recognition for the Agentic AI program, covering autonomous agent design, OCI generative AI services, structured tool calling, and agentic planning.'
    },
    {
      id: 'deloitte-data-analytics',
      title: 'Deloitte Data Analytics Job Simulation',
      issuer: 'Deloitte / Forage',
      date: '14 August 2026',
      credentialId: '6a7f3098aa694bdf89596229',
      verificationUrl: 'https://forage.com/verify/6a7f3098aa694bdf89596229',
      skills: ['Business Intelligence', 'Data Strategy', 'Statistical Modeling', 'Tableau/Analytics'],
      accentColor: 'from-emerald-600 to-teal-600',
      badgeLabel: 'Deloitte Verified',
      imageSrc: '/assets/certifications/deloitte_page-0001.avif',
      description: 'Simulation exploring enterprise data architecture, business intelligence dashboards, client advisory, and statistical risk modeling.'
    },
    {
      id: 'tata-genai-data',
      title: 'GenAI Powered Data Analytics Job Simulation',
      issuer: 'Tata / Forage',
      date: '12 August 2026',
      credentialId: '6a7c8a233266dbc982059c85',
      verificationUrl: 'https://forage.com/verify/6a7c8a233266dbc982059c85',
      skills: ['GenAI Data Analysis', 'Executive Reporting', 'Pattern Discovery', 'Predictive Insights'],
      accentColor: 'from-blue-600 to-cyan-600',
      badgeLabel: 'Tata Simulation',
      imageSrc: '/assets/certifications/GenAI Powered Data Analytics Job Simulation_page-0001.avif',
      description: 'Job simulation focused on applying generative AI to business analytics, automated reporting, anomaly detection, and decision support.'
    },
    {
      id: 'adobe-ai-essentials',
      title: 'AI Essentials for Marketers: Mindset, Use Cases and Workflows',
      issuer: 'Adobe',
      date: '1 September 2026',
      verificationUrl: 'https://learning.adobe.com',
      skills: ['Generative AI', 'Prompt Engineering', 'AI Workflows', 'Marketing Automation'],
      accentColor: 'from-purple-600 to-pink-600',
      badgeLabel: 'Adobe Certified',
      imageSrc: '/assets/certifications/Adobe.avif',
      description: 'Adobe Certificate of Completion for "AI essentials for marketers: mindset, use cases and workflows", issued 1 September 2026.'
    },
    {
      id: 'internpe-data-analyst',
      title: 'Internship Completion Certificate — AI/ML Intern',
      issuer: 'InternPe',
      date: '06 September 2026',
      credentialId: 'IPI#87258',
      verificationUrl: 'https://internpe.in/verify.html',
      skills: ['AI & Machine Learning', 'Data Science & Analytics', 'Exploratory Data Analysis', 'Predictive Modeling'],
      accentColor: 'from-cyan-600 to-blue-600',
      badgeLabel: 'InternPe Verified',
      imageSrc: '/assets/certifications/internpay.avif',
      description: 'InternPe internship completion certificate (CID IPI#87258) for the period 10 August – 06 September 2026. Domain: AI & Machine Learning + Data Science & Analytics; designation: Intern.'
    },
    {
      id: 'tutorialspoint-inventory',
      title: 'AI-Powered Smart Inventory Management System using Python',
      issuer: 'TutorialsPoint Academy',
      date: '29 July 2026',
      credentialId: 'TP-1OTGS7EX',
      verificationUrl: 'https://verify.tutorialspoint.com',
      skills: ['Python', 'Inventory Data Analysis', 'Pattern Detection', 'Workflow Automation'],
      accentColor: 'from-orange-500 to-amber-500',
      badgeLabel: 'TutorialsPoint Verified',
      imageSrc: '/assets/certifications/internship_tutorialspoint_page-0001.avif',
      description: 'Certificate of Completion dated 29 July 2026 for the AI-powered smart inventory management system course in Python. Verifiable at verify.tutorialspoint.com with number TP-1OTGS7EX.'
    }
  ] as Certification[],

  skillsCategorized: [
    {
      category: 'Programming & Foundations',
      skills: [
        { name: 'Python', level: 5, highlight: true },
        { name: 'SQL', level: 4 },
        { name: 'Java', level: 3 },
        { name: 'C/C++', level: 3 },
        { name: 'Git & GitHub', level: 4 },
        { name: 'REST APIs', level: 4 }
      ]
    },
    {
      category: 'Data Analysis & Visualization',
      skills: [
        { name: 'Pandas & NumPy', level: 5, highlight: true },
        { name: 'Exploratory Data Analysis', level: 5, highlight: true },
        { name: 'Data Cleaning', level: 4 },
        { name: 'Statistical Analysis', level: 4 },
        { name: 'Matplotlib', level: 4 },
        { name: 'Seaborn', level: 4 },
        { name: 'Streamlit', level: 4 }
      ]
    },
    {
      category: 'Machine Learning',
      skills: [
        { name: 'Scikit-learn', level: 5, highlight: true },
        { name: 'Random Forest', level: 5, highlight: true },
        { name: 'Predictive Modeling', level: 4 },
        { name: 'Feature Engineering', level: 4 },
        { name: 'Model Evaluation', level: 4 },
        { name: 'Neural Networks', level: 4 },
        { name: 'PyTorch', level: 4 }
      ]
    },
    {
      category: 'LLM, RAG & OCR',
      skills: [
        { name: 'Retrieval-Augmented Generation (RAG)', level: 5, highlight: true },
        { name: 'FAISS', level: 5, highlight: true },
        { name: 'Ollama (Local LLMs)', level: 5, highlight: true },
        { name: 'Hallucination Prevention', level: 5, highlight: true },
        { name: 'ChromaDB', level: 4 },
        { name: 'Embedding Models', level: 4 },
        { name: 'BM25 Retrieval', level: 4 },
        { name: 'Cross-Encoder Reranking', level: 4 },
        { name: 'TrOCR (Handwriting)', level: 4, highlight: true },
        { name: 'Tesseract OCR', level: 4 },
        { name: 'PyMuPDF', level: 4 }
      ]
    },
    {
      category: 'Backend & AI Agents',
      skills: [
        { name: 'FastAPI', level: 5, highlight: true },
        { name: 'Model Context Protocol (FastMCP)', level: 4, highlight: true },
        { name: 'AI Agents & Tool Calling', level: 4 },
        { name: 'React', level: 3 }
      ]
    },
    {
      category: 'Databases & Tools',
      skills: [
        { name: 'MySQL', level: 4 },
        { name: 'SQLite', level: 4 },
        { name: 'Jupyter Notebook', level: 4 },
        { name: 'Google Colab', level: 4 },
        { name: 'VS Code', level: 4 }
      ]
    },
    {
      category: 'Soft Skills',
      skills: [
        { name: 'Problem Solving', level: 5, highlight: true },
        { name: 'Self-Learning & Curiosity', level: 5, highlight: true },
        { name: 'Communication & Presentation', level: 4 },
        { name: 'Consistency & Discipline', level: 4 },
        { name: 'Teamwork & Collaboration', level: 4 },
        { name: 'Time Management', level: 4 }
      ]
    },
    {
      // Interests carry no proficiency bars — they are shown as plain entries.
      category: 'Interests',
      skills: [
        { name: 'Coding & personal projects' },
        { name: 'Watching web series' },
        { name: 'Building iOS-style interfaces' }
      ]
    }
  ] as SkillCategory[],

  notes: [
    {
      id: 'note-1',
      title: '2027 AI/ML Engineering Objectives',
      date: 'Yesterday',
      category: 'Career Notes',
      content: 'Targeting AI/ML engineering roles focused on local RAG systems and document AI. Core focus: fully offline retrieval pipelines that answer only from evidence, page-level citations, numeric verification, and refusing to answer when the evidence is not there.'
    },
    {
      id: 'note-2',
      title: 'Local RAG Pipeline Blueprint (DocuLens)',
      date: 'Sep 12, 2026',
      category: 'Technical Stack',
      content: '1. Extraction: PyMuPDF for born-digital PDFs, Tesseract OCR for images and scanned pages.\n2. Chunking: text split with page numbers carried through so every chunk keeps its source.\n3. Embedding: nomic-embed-text locally via Ollama.\n4. Index: FAISS dense vector store, no cloud API keys.\n5. Generation: qwen2.5:3b answers only from retrieved chunks, with page citations, numeric verification and a hard refusal when evidence is insufficient.'
    },
    {
      id: 'note-3',
      title: 'FastMCP Implementation Notes',
      date: 'Sep 04, 2026',
      category: 'AI/ML Focus',
      content: 'Model Context Protocol allows IDEs (Cursor/VS Code) to execute Python tools natively. For MLOps agent: exposed dataset profiling, automated scikit-learn cross-validation, and ChromaDB vector search as standard JSON-RPC tools.'
    },
    {
      id: 'note-4',
      title: 'Handwriting Recognition Notes',
      date: 'Aug 28, 2026',
      category: 'Technical Stack',
      content: 'Page pipeline: binarize, deskew, line segmentation, then TrOCR-base per line with Tesseract for printed scans. Retrieval is dense + BM25 fused with reciprocal rank fusion, then a cross-encoder re-rank. OCR confidence gates the answer. On synthetic pages CER came out at 0.017; accuracy on real human handwriting is still unmeasured, so no number is claimed for it.'
    }
  ] as NoteItem[],

  calendarEvents: [
    {
      id: 'cal-1',
      title: 'Oracle Agentic AI Certified Foundations Associate',
      date: '2026-08-17',
      time: '10:00 AM',
      type: 'certification',
      description: 'Oracle University Certificate of Recognition, credential 103519150AAI26OFA.'
    },
    {
      id: 'cal-2',
      title: 'InternPe AI/ML Internship — Completion',
      date: '2026-09-06',
      time: '05:00 PM',
      type: 'internship',
      description: '4-week AI/ML + Data Science internship (10 Aug – 06 Sep 2026), CID IPI#87258.'
    },
    {
      id: 'cal-3',
      title: 'Deloitte Data Analytics Job Simulation',
      date: '2026-08-14',
      time: '02:30 PM',
      type: 'certification',
      description: 'Completed corporate business intelligence and analytics simulation.'
    },
    {
      id: 'cal-4',
      title: 'Tata GenAI Powered Data Analytics Job Simulation Credential',
      date: '2026-08-12',
      time: '11:00 AM',
      type: 'certification',
      description: 'Completed generative intelligence business analytics and data simulation.'
    },
    {
      id: 'cal-5',
      title: 'Adobe AI Essentials for Marketers',
      date: '2026-09-01',
      time: '12:00 PM',
      type: 'certification',
      description: 'Certificate of Completion — "AI essentials for marketers: mindset, use cases and workflows".'
    },
    {
      id: 'cal-6',
      title: 'TutorialsPoint — AI-Powered Smart Inventory Management',
      date: '2026-07-29',
      time: '06:00 PM',
      type: 'certification',
      description: 'Certificate of Completion for the Python inventory management course, number TP-1OTGS7EX.'
    },
    {
      id: 'cal-7',
      title: 'InternPe AI/ML Internship — Start',
      date: '2026-08-10',
      time: '09:00 AM',
      type: 'internship',
      description: 'Began the 4-week AI/ML + Data Science internship (Offer ID IPI#87258).'
    }
  ] as CalendarEvent[],

  favoriteShows: [
    {
      title: 'Breaking Bad',
      genre: 'Crime / Drama',
      rating: '9.5/10',
      color: 'from-emerald-800 to-zinc-950',
      quote: 'I am the one who knocks.',
      posterSrc: 'breakingbad.jpg',
      synopsis: 'A chemistry teacher diagnosed with terminal cancer turns to manufacturing methamphetamine with a former student to secure his family’s financial future.'
    },
    {
      title: 'The Boys',
      genre: 'Action / Sci-Fi',
      rating: '8.7/10',
      color: 'from-rose-800 to-zinc-950',
      quote: 'Never meet your heroes.',
      posterSrc: 'The Boys.jpg',
      synopsis: 'A group of vigilantes sets out to take down corrupt superheroes who abuse their superpowers instead of using them for good.'
    },
    {
      title: 'Money Heist',
      genre: 'Thriller / Heist',
      rating: '8.2/10',
      color: 'from-red-800 to-zinc-950',
      quote: 'Bella Ciao.',
      posterSrc: 'Money Heist.jpg',
      synopsis: 'An unusual group of robbers attempt to carry out the most perfect robbery in Spanish history - stealing 2.4 billion euros from the Royal Mint of Spain.'
    },
    {
      title: 'Dark',
      genre: 'Sci-Fi / Mystery',
      rating: '8.7/10',
      color: 'from-amber-900 to-zinc-950',
      quote: 'The question isn’t where, but when.',
      posterSrc: 'Dark.jpg',
      synopsis: 'A family saga with a supernatural twist, set in a German town where the disappearance of two young children exposes the relationships among four families.'
    },
    {
      title: 'Vikings',
      genre: 'Historical / Adventure',
      rating: '8.5/10',
      color: 'from-sky-900 to-zinc-950',
      quote: 'Power is always dangerous.',
      posterSrc: 'vikings.jpg',
      synopsis: 'Ragnar Lothbrok, a legendary Norse hero, rises from a simple farmer to the commander of Viking tribes and King of Denmark.'
    }
  ],

  musicTracks: [
    {
      id: 'track-1',
      title: 'Rhythm Funk',
      artist: 'AlexGuz',
      album: 'Studio Funk Grooves',
      duration: '2:40',
      audioUrl: '/assets/music/alexguz-rhythm-funk-511536.mp3',
      coverColor: 'from-purple-600 via-indigo-600 to-blue-700',
      genre: 'Funk / Focus Groove'
    },
    {
      id: 'track-2',
      title: 'Tokyo Funk Commercial Promo',
      artist: 'FASSounds',
      album: 'Tokyo Neon Nights',
      duration: '1:35',
      audioUrl: '/assets/music/fassounds-tokyo-funk-commercial-promo-funk-423844.mp3',
      coverColor: 'from-amber-600 via-orange-600 to-rose-700',
      genre: 'Commercial Funk / Upbeat'
    }
  ],

  photos: [
    {
      id: 'photo-123760',
      title: 'Urban Architecture & Skyline',
      category: 'Photography',
      description: 'Striking metropolitan architectural geometry captured with dramatic dynamic range and perspective.',
      url: '/assets/photos/123760.avif',
      date: '2026',
      location: 'Metropolis'
    },
    {
      id: 'photo-1566397',
      title: 'Nature & Landscape Focus',
      category: 'Landscape',
      description: 'Lush natural landscape highlighting tranquility, natural light, and organic depth.',
      url: '/assets/photos/1566397.avif',
      date: '2026',
      location: 'National Park'
    },
    {
      id: 'photo-250542',
      title: 'Minimalist Workspace & Code',
      category: 'Workspace',
      description: 'Clean engineer workstation aesthetic optimized for high-velocity software development.',
      url: '/assets/photos/250542.avif',
      date: '2026',
      location: 'Dev Studio'
    },
    {
      id: 'photo-26640376',
      title: 'AI Neural Lab Aesthetics',
      category: 'Technology',
      description: 'Atmospheric laboratory setting exploring generative intelligence and machine learning experimentation.',
      url: '/assets/photos/26640376.avif',
      date: '2026',
      location: 'AI Research Lab'
    },
    {
      id: 'photo-295657',
      title: 'Cyberpunk Neon Horizon',
      category: 'Nightscape',
      description: 'High-contrast nocturnal streetscape bathed in vibrant magenta and cyan illumination.',
      url: '/assets/photos/295657.avif',
      date: '2026',
      location: 'Metropolitan Core'
    },
    {
      id: 'photo-38598',
      title: 'Atmospheric Sunset Horizon',
      category: 'Landscape',
      description: 'Warm twilight gradient capturing evening reflections and golden hour tones.',
      url: '/assets/photos/38598.avif',
      date: '2026',
      location: 'Coastline'
    },
    {
      id: 'photo-4512060',
      title: 'Modern Architecture Perspective',
      category: 'Architecture',
      description: 'Contemporary facade lines and structural elegance photographed under crisp daylight.',
      url: '/assets/photos/4512060.avif',
      date: '2026',
      location: 'Urban Hub'
    },
    {
      id: 'photo-4512081',
      title: 'Geometric Symmetry & Glass',
      category: 'Architecture',
      description: 'Intricate glass reflections and mathematical symmetry in modern urban infrastructure.',
      url: '/assets/photos/4512081.avif',
      date: '2026',
      location: 'Financial Tower'
    },
    {
      id: 'photo-7310',
      title: 'Creative Studio Lighting',
      category: 'Photography',
      description: 'Controlled studio lighting and deep cinematic shadow contrast.',
      url: '/assets/photos/7310.avif',
      date: '2026',
      location: 'Studio Pro'
    },
    {
      id: 'photo-cat',
      title: 'Studio Companion & Mascot',
      category: 'Portraits',
      description: 'Wholesome studio cat keeping developer spirits high during late-night model training runs.',
      url: '/assets/images/cute_white_cat.avif',
      date: '2026',
      location: 'Home Studio'
    }
  ],

  videos: [
    {
      id: 'vid-34301',
      title: 'Neural Flow & Motion Dynamics',
      url: '/assets/video/34301-400974283_medium.mp4',
      filename: '34301-400974283_medium.mp4',
      duration: '0:13',
      category: 'Visual Reel',
      description: 'High-definition dynamic visual showcase demonstrating fluid simulation and aesthetic motion design.',
      posterBg: 'from-blue-600 via-indigo-700 to-purple-800'
    },
    {
      id: 'vid-149947',
      title: 'Cinematic Visual Sequence 01',
      url: '/assets/video/149947-797491657_medium.mp4',
      filename: '149947-797491657_medium.mp4',
      duration: '0:10',
      category: 'Cinematics',
      description: 'High-definition 1080p motion video demonstration with atmospheric color grading.',
      posterBg: 'from-amber-600 via-orange-700 to-rose-800'
    },
    {
      id: 'vid-172475',
      title: 'Widescreen Motion Reel 02',
      url: '/assets/video/172475-847499816_medium.mp4',
      filename: '172475-847499816_medium.mp4',
      duration: '0:30',
      category: 'Landscape',
      description: 'Widescreen landscape and creative motion sequence exploring scale, light, and perspective.',
      posterBg: 'from-emerald-600 via-teal-700 to-cyan-800'
    },
    {
      id: 'vid-178501',
      title: 'Atmospheric Creative Reel 03',
      url: '/assets/video/178501-860033423_medium.mp4',
      filename: '178501-860033423_medium.mp4',
      duration: '0:30',
      category: 'Ambient',
      description: 'Atmospheric visual reel featuring synchronized motion dynamics and ambient visual rhythm.',
      posterBg: 'from-purple-600 via-fuchsia-700 to-pink-800'
    },
    {
      id: 'vid-48569',
      title: 'Ultra-HD Motion Sequence 05',
      url: '/assets/video/48569-454825064_medium.mp4',
      filename: '48569-454825064_medium.mp4',
      duration: '0:10',
      category: 'Cinematics',
      description: 'Ultra-high resolution creative visual showcase featuring vibrant illumination and smooth motion tracking.',
      posterBg: 'from-sky-600 via-blue-700 to-indigo-800'
    }
  ],

  galleryMedia: [
    {
      id: 'arch-rag',
      title: 'DocuLens Local RAG Pipeline',
      category: 'Architecture',
      caption: 'PyMuPDF + Tesseract extraction, nomic-embed-text vectors in FAISS, qwen2.5:3b answers with page citations',
      badge: 'LLM Systems'
    },
    {
      id: 'arch-mcp',
      title: 'Agentic MLOps FastMCP Server Execution',
      category: 'Agent System',
      caption: 'Claude Desktop client invoking local automated training tools',
      badge: 'MCP Protocol'
    },
    {
      id: 'arch-handwriting',
      title: 'Handwritten Document Understanding Pipeline',
      category: 'Machine Learning',
      caption: 'TrOCR line recognition + dense / BM25 fusion with cross-encoder re-ranking',
      badge: 'Document AI'
    },
    {
      id: 'cert-oracle',
      title: 'Oracle Agentic AI Foundations Associate Badge',
      category: 'Certifications',
      caption: 'Autonomous agent foundations and Oracle generative AI services',
      badge: 'Oracle Verified'
    }
  ]
};
