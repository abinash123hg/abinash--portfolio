import { PendulumFooter } from "../components/PendulumFooter";

export function Home() {
  return (
    <div className="page-container page-home">
      <section className="hero-section">
        <div className="hero-badge">AI/ML developer · RAG, LLMs, MCP & data analytics</div>
        <h1 className="hero-title">Abinash Swain</h1>
        <p className="hero-subtitle">
          Building practical AI systems from data to intelligent decisions.
        </p>
        <p className="hero-description">
          I build AI and data-driven applications with machine learning, LLMs, RAG, MCP, AI agents, and
          data analytics — turning technical ideas into working tools.
        </p>
        <div className="hero-actions">
          <a href="#portfolio" className="btn btn-primary">Enter portfolio</a>
          <a href="https://github.com/abinash123hg" className="btn btn-outline" target="_blank" rel="noreferrer">
            Résumé
          </a>
          <a href="https://github.com/abinash123hg" className="btn btn-outline" target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a href="https://www.linkedin.com/in/abinash-swain-a941a3330" className="btn btn-outline" target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a href="mailto:swainabinash839@gmail.com" className="btn btn-outline">
            Email
          </a>
        </div>
        <p className="hero-note">
          Open to AI/ML engineering roles, technical collaborations, and data science opportunities
        </p>
      </section>

      <section className="profile-section desktop-only">
        <h2 className="section-title">Profile at a Glance</h2>
        <div className="profile-grid">
          <div className="profile-card">
            <div className="profile-label">Based in</div>
            <div className="profile-value">Bhubaneswar, Odisha, India</div>
          </div>
          <div className="profile-card">
            <div className="profile-label">Studying</div>
            <div className="profile-value">
              B.Tech CSE — AI & ML<br />
              Centurion University of Technology and Management (CUTM)
            </div>
          </div>
          <div className="profile-card">
            <div className="profile-label">Experience</div>
            <div className="profile-value">
              AI/ML Intern<br />
              InternPe · August - September 2026 (4-Week Program)
            </div>
          </div>
          <div className="profile-card">
            <div className="profile-label">Focus</div>
            <div className="profile-value">
              LLMs, RAG, MCP agents, machine learning, analytics
            </div>
          </div>
        </div>
      </section>

      <PendulumFooter />
    </div>
  );
}