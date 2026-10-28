/**
 * Below-the-fold landing sections (About, Expertise, Stack, Process, Work,
 * Experience, Certifications, Contact).
 *
 * This module is code-split and loaded lazily from LandingScreen so the
 * hero/above-the-fold content stays in the smallest possible initial chunk.
 */
import React from 'react';
import {
  ArrowUpRight,
  Bot,
  BrainCircuit,
  Download,
  ExternalLink,
  Github,
  Mail,
  SearchCode,
} from 'lucide-react';
import { portfolioData } from '../../data/portfolioData';

const expertise = [
  {
    icon: BrainCircuit,
    title: 'AI & LLM applications',
    text: 'LLM-powered applications, AI assistants, structured generation, and practical intelligent workflows.',
  },
  {
    icon: SearchCode,
    title: 'RAG & knowledge systems',
    text: 'Document-based AI applications using embeddings, vector search, semantic retrieval, and grounded responses.',
  },
  {
    icon: Bot,
    title: 'MCP & AI agents',
    text: 'Tool-using AI systems built with MCP, structured tool calling, and agent-based workflows.',
  },
];

const mlDataAreas = [
  {
    title: 'Machine learning',
    text: 'I work with data preprocessing, feature engineering, classification, regression, neural networks, model training, and evaluation to build predictive solutions.',
  },
  {
    title: 'Data analytics',
    text: 'I use Python, SQL, Pandas, NumPy, exploratory analysis, and visualization to understand datasets, identify patterns, and turn data into useful insights.',
  },
];

const systems = [
  { title: 'LLM applications', text: 'LLMs · Prompt engineering · Generative AI · AI assistants' },
  { title: 'RAG systems', text: 'Embeddings · Vector search · Vector databases · Semantic retrieval' },
  { title: 'MCP & agentic AI', text: 'MCP · AI agents · Tool calling · Workflow automation' },
  { title: 'Machine learning', text: 'Python · Scikit-learn · Neural networks · Model evaluation' },
  { title: 'Data analytics', text: 'Python · SQL · Pandas · NumPy · Data visualization' },
];

const workflow = [
  { step: '01', name: 'Understand', text: 'Analyze the problem, data, documents, requirements, and expected outcome.' },
  { step: '02', name: 'Build', text: 'Develop the ML model, RAG pipeline, LLM application, MCP server, or AI-agent workflow.' },
  { step: '03', name: 'Evaluate', text: 'Measure model performance, retrieval quality, reliability, and output quality using appropriate evaluation methods.' },
  { step: '04', name: 'Improve', text: 'Refine prompts, retrieval, models, workflows, and user experience based on evaluation results.' },
  { step: '05', name: 'Deliver', text: 'Turn the solution into a usable application or interactive system.' },
];

const projects = [
  {
    projectNumber: '01',
    name: 'MCP Server for Local ML Operations',
    description: 'A Python MCP server built with the MCP FastMCP SDK for local machine-learning workflows, including dataset profiling, model training, hyperparameter optimization, evaluation, and tool-based interaction with AI applications.',
    technologies: ['Python', 'MCP', 'FastMCP', 'Scikit-learn', 'Pandas'],
    githubUrl: 'https://github.com/abinash123hg/agentic-mlops-mcp-engine.git',
    projectUrl: '',
  },
  {
    projectNumber: '02',
    name: 'RAG Knowledge Assistant',
    description: 'A retrieval-based AI application that processes documents, creates embeddings, searches relevant content, and uses an LLM to generate grounded answers.',
    technologies: ['Python', 'LLM', 'RAG', 'Embeddings', 'Vector Database'],
    githubUrl: 'https://github.com/abinash123hg/Document-RAG-Agent',
    projectUrl: '',
  },
  {
    projectNumber: '03',
    name: 'LLM-Powered Data Analyst',
    description: 'An AI analytics application that allows users to ask questions about datasets in natural language and receive structured analytical insights and visual exploration support.',
    technologies: ['Python', 'LLM', 'Pandas', 'SQL', 'Data Visualization'],
    githubUrl: '',
    projectUrl: '',
  },
  {
    projectNumber: '04',
    name: 'AI Agent System',
    description: 'A tool-using AI workflow that combines an LLM, structured tools, contextual information, and task execution for multi-step workflows.',
    technologies: ['Python', 'LLM', 'AI Agents', 'Tool Calling', 'MCP'],
    githubUrl: 'https://github.com/abinash123hg/team-copilot-agent',
    projectUrl: '',
  },
  {
    projectNumber: '05',
    name: 'Smart Inventory AI',
    description: 'An AI/ML project focused on inventory analysis and prediction using data-driven techniques to support inventory-related decisions.',
    technologies: ['Python', 'Machine Learning', 'Pandas', 'Data Analytics'],
    githubUrl: '',
    projectUrl: '',
  },
];

const experience = [
  {
    title: 'Data Analyst Intern',
    organization: 'InternPe',
    range: 'August 2026 – Present',
    text: 'Data preprocessing, exploratory data analysis, machine learning models, predictive analytics, and project development.',
  },
  {
    title: 'AI/ML Developer',
    organization: 'TutorialsPoint',
    range: 'June 2026 – Present',
    text: 'AI/ML development, RAG, deep learning, LLM-related systems, and intelligent applications.',
  },
];

const certifications = [
  {
    organization: 'Oracle',
    title: 'Oracle Agentic AI Foundations Associate',
    credential: '1Z0-1157-26',
    date: 'August 17, 2026',
    description: 'Oracle Agentic AI Foundations Associate credential.',
  },
  {
    organization: 'Adobe',
    title: 'AI Essentials for Marketers: Mindset, Use Cases and Workflows',
    credential: '',
    date: '',
    description: 'Adobe AI essentials learning credential for marketing workflows and generative AI use cases.',
  },
  {
    organization: 'Deloitte',
    title: 'Data Analytics Job Simulation',
    credential: '',
    date: '',
    description: 'Deloitte data analytics job simulation focused on practical analytics and interpretation.',
  },
  {
    organization: 'Tata / Forage',
    title: 'GenAI Powered Data Analytics Job Simulation',
    credential: '',
    date: '',
    description: 'GenAI-powered data analytics job simulation covering practical analytics and insight workflows.',
  },
  {
    organization: 'TutorialsPoint',
    title: 'AI/ML Developer',
    credential: '',
    date: 'June 2026 – Present',
    description: 'AI/ML development, RAG, deep learning, LLM-related systems, and intelligent applications.',
  },
  {
    organization: 'InternPe',
    title: 'Data Analyst Internship Certificate',
    credential: '',
    date: 'August 2026 – Present',
    description: 'Data analytics internship certificate covering preprocessing, exploratory analysis, machine learning, and predictive analytics.',
  },
];

export const LandingSections: React.FC = () => {
  return (
    <>
      <section id="about" className="portfolio-section portfolio-about">
        <div className="portfolio-section-heading">
          <span className="portfolio-kicker">About</span>
          <h2>About Abinash</h2>
        </div>
        <div className="portfolio-about-grid">
          <div className="portfolio-about-copy">
            <p>I am a B.Tech Computer Science &amp; Engineering student specializing in Artificial Intelligence &amp; Machine Learning at Centurion University of Technology and Management. I work on machine learning, data analytics, LLM applications, RAG systems, MCP-based tooling, and AI agents, with a focus on building practical solutions.</p>
            <p>I am currently building real-world experience through roles at InternPe and TutorialsPoint, while working towards AI/ML engineering internships, technical collaborations, and data science opportunities.</p>
            <dl className="portfolio-factlist portfolio-factlist--rows">
              <div><dt>Degree</dt><dd>B.Tech CSE — AI &amp; ML</dd></div>
              <div><dt>University</dt><dd>Centurion University of Technology and Management</dd></div>
              <div><dt>CGPA</dt><dd>{portfolioData.cgpa}</dd></div>
              <div><dt>Based in</dt><dd>{portfolioData.location}</dd></div>
            </dl>
          </div>
          <ol className="portfolio-focus-list">
            <li>
              <span className="portfolio-index">01</span>
              <div>
                <h3>Intelligence</h3>
                <p>LLM applications and practical AI assistants.</p>
              </div>
            </li>
            <li>
              <span className="portfolio-index">02</span>
              <div>
                <h3>Retrieval</h3>
                <p>RAG systems, embeddings, and grounded knowledge.</p>
              </div>
            </li>
            <li>
              <span className="portfolio-index">03</span>
              <div>
                <h3>Delivery</h3>
                <p>MCP agents, ML workflows, and useful data products.</p>
              </div>
            </li>
          </ol>
        </div>
      </section>

      <section id="expertise" className="portfolio-section portfolio-expertise">
        <div className="portfolio-expertise-grid">
          <div className="portfolio-section-heading portfolio-heading-rail">
            <span className="portfolio-kicker">Expertise</span>
            <h2>What I build</h2>
            <p>Three areas I work in end to end — from the first dataset to a system someone can use.</p>
          </div>
          <ol className="portfolio-expertise-list">
            {expertise.map((item, index) => {
              const Icon = item.icon;
              return (
                <li key={item.title}>
                  <span className="portfolio-index">0{index + 1}</span>
                  <div>
                    <h3><Icon size={18} strokeWidth={1.75} />{item.title}</h3>
                    <p>{item.text}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>

        <div className="portfolio-ml-data">
          <div className="portfolio-ml-data__intro">
            <span className="portfolio-kicker">ML &amp; data</span>
            <h3>From raw data to models people can use</h3>
          </div>
          {mlDataAreas.map((item) => (
            <article className="portfolio-ml-data__item" key={item.title}>
              <h4>{item.title}</h4>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="portfolio-section portfolio-systems">
        <div className="portfolio-section-heading">
          <span className="portfolio-kicker">Stack</span>
          <h2>Technology I work with</h2>
        </div>
        <dl className="portfolio-stack">
          {systems.map((item, index) => (
            <div key={item.title}>
              <dt><span className="portfolio-index">0{index + 1}</span>{item.title}</dt>
              <dd>{item.text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="portfolio-section portfolio-workflow">
        <div className="portfolio-section-heading">
          <span className="portfolio-kicker">Process</span>
          <h2>How a system gets built</h2>
        </div>
        <ol className="portfolio-process">
          {workflow.map((item) => (
            <li key={item.step}>
              <span className="portfolio-process__index">{item.step}</span>
              <h3>{item.name}</h3>
              <p>{item.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="work" className="portfolio-section portfolio-work">
        <div className="portfolio-section-heading">
          <span className="portfolio-kicker">Selected work</span>
          <h2>Featured work</h2>
          <p>A selection of projects focused on practical AI, machine learning, retrieval systems, data analysis, and intelligent automation.</p>
        </div>
        <div className="portfolio-work-list">
          {projects.map((project, index) => (
            <article className={`portfolio-work-item${index === 0 ? ' portfolio-work-item--lead' : ''}`} key={project.name}>
              <span className="portfolio-work-item__number">{project.projectNumber}</span>
              <div className="portfolio-work-item__body">
                <h3>{project.name}</h3>
                <p>{project.description}</p>
                <div className="portfolio-tag-row">
                  {project.technologies.map((tech) => <span key={tech}>{tech}</span>)}
                </div>
              </div>
              <div className="portfolio-work-item__links">
                {project.projectUrl && (
                  <a className="portfolio-textlink" href={project.projectUrl}>
                    <span>View project</span><ExternalLink size={14} />
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    className="portfolio-textlink"
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`View ${project.name} on GitHub`}
                  >
                    <Github size={14} /><span>GitHub</span>
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="portfolio-section portfolio-experience">
        <div className="portfolio-section-heading">
          <span className="portfolio-kicker">Background</span>
          <h2>Experience</h2>
        </div>
        <ol className="portfolio-timeline">
          {experience.map((item) => (
            <li key={item.title}>
              <span className="portfolio-timeline__when">{item.range}</span>
              <div>
                <h3>{item.title}</h3>
                <span className="portfolio-timeline__org">{item.organization}</span>
                <p>{item.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="portfolio-section portfolio-certifications">
        <div className="portfolio-section-heading">
          <span className="portfolio-kicker">Credentials</span>
          <h2>Certifications &amp; learning</h2>
          <p>Certifications and practical learning across AI, data analytics, and emerging technologies.</p>
        </div>
        <ul className="portfolio-credential-list">
          {certifications.map((item) => (
            <li key={item.title}>
              <div className="portfolio-credential-main">
                <span className="portfolio-credential-issuer">{item.organization}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
              {(item.credential || item.date) && (
                <div className="portfolio-credential-meta">
                  {item.credential && <span>Credential {item.credential}</span>}
                  {item.date && <span>{item.date}</span>}
                </div>
              )}
            </li>
          ))}
        </ul>
      </section>

      <section id="contact" className="portfolio-section portfolio-contact">
        <div className="portfolio-contact-panel">
          <div className="portfolio-contact-copy">
            <span className="portfolio-kicker">Contact</span>
            <h2>Let&rsquo;s build something practical.</h2>
            <p>Interested in AI/ML projects, LLM applications, RAG systems, MCP tooling, data analytics, internships, or collaboration? Feel free to get in touch.</p>
            <a className="portfolio-contact-mail" href={`mailto:${portfolioData.email}`}>
              <Mail size={16} />{portfolioData.email}
            </a>
          </div>
          <div className="portfolio-contact-list">
            <a href={`mailto:${portfolioData.email}`} aria-label={`Email Abinash Swain at ${portfolioData.email}`}>
              <span>Email</span><ArrowUpRight size={16} />
            </a>
            <a href={portfolioData.linkedin} target="_blank" rel="noreferrer" aria-label="Visit Abinash Swain's LinkedIn profile">
              <span>LinkedIn</span><ArrowUpRight size={16} />
            </a>
            <a href={portfolioData.github} target="_blank" rel="noreferrer" aria-label="Visit Abinash Swain's GitHub profile">
              <span>GitHub</span><ArrowUpRight size={16} />
            </a>
            <a href="/Abinash-Swain-Resume.pdf" download aria-label="Download Abinash Swain's resume (PDF)">
              <span>Résumé — PDF</span><Download size={16} />
            </a>
          </div>
        </div>
      </section>
    </>
  );
};
