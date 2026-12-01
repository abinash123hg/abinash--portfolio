import { PendulumFooter } from "../components/PendulumFooter";

export function About() {
  return (
    <div className="page-container page-about">
      <section className="about-section">
        <div className="section-header">
          <span className="section-label">About</span>
          <h2 className="section-title">About Abinash</h2>
        </div>
        <p className="about-description">
          I am a B.Tech Computer Science & Engineering student specializing in Artificial Intelligence &
          Machine Learning at Centurion University of Technology and Management. I work on machine learning,
          data analytics, LLM applications, RAG systems, MCP-based tooling, and AI agents, with a focus on
          building practical solutions.
        </p>
        <p className="about-description">
          I am currently building real-world experience through roles at InternPe and TutorialsPoint, while
          working towards AI/ML engineering internships, technical collaborations, and data science
          opportunities.
        </p>

        <div className="about-details">
          <div className="detail-card">
            <div className="detail-label">Degree</div>
            <div className="detail-value">B.Tech CSE — AI & ML</div>
          </div>
          <div className="detail-card">
            <div className="detail-label">University</div>
            <div className="detail-value">
              Centurion University of Technology and Management
            </div>
          </div>
          <div className="detail-card">
            <div className="detail-label">CGPA</div>
            <div className="detail-value">9.01 / 10.0</div>
          </div>
          <div className="detail-card">
            <div className="detail-label">Based in</div>
            <div className="detail-value">Bhubaneswar, Odisha, India</div>
          </div>
        </div>

        <div className="focus-areas">
          <h3 className="focus-title">Focus Areas</h3>
          <div className="focus-grid">
            <div className="focus-item">
              <span className="focus-number">01</span>
              <div className="focus-content">
                <div className="focus-label">Intelligence</div>
                <div className="focus-text">LLM applications and practical AI assistants.</div>
              </div>
            </div>
            <div className="focus-item">
              <span className="focus-number">02</span>
              <div className="focus-content">
                <div className="focus-label">Retrieval</div>
                <div className="focus-text">RAG systems, embeddings, and grounded knowledge.</div>
              </div>
            </div>
            <div className="focus-item">
              <span className="focus-number">03</span>
              <div className="focus-content">
                <div className="focus-label">Delivery</div>
                <div className="focus-text">MCP agents, ML workflows, and useful data products.</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <PendulumFooter />
    </div>
  );
}