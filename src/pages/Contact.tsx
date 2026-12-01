import { PendulumFooter } from "../components/PendulumFooter";

export function Contact() {
  return (
    <div className="page-container page-contact">
      <section className="contact-section">
        <div className="section-header">
          <span className="section-label">Contact</span>
          <h2 className="section-title">Let’s build something practical.</h2>
        </div>
        <p className="contact-description">
          Interested in AI/ML projects, LLM applications, RAG systems, MCP tooling, data analytics,
          internships, or collaboration? Feel free to get in touch.
        </p>

        <div className="contact-grid">
          <div className="contact-card">
            <div className="contact-label">Email</div>
            <a href="mailto:swainabinash839@gmail.com" className="contact-value">
              swainabinash839@gmail.com
            </a>
          </div>
          <div className="contact-card">
            <div className="contact-label">LinkedIn</div>
            <a
              href="https://www.linkedin.com/in/abinash-swain-a941a3330"
              className="contact-value"
              target="_blank"
              rel="noreferrer"
            >
              linkedin.com/in/abinash-swain-a941a3330
            </a>
          </div>
          <div className="contact-card">
            <div className="contact-label">GitHub</div>
            <a
              href="https://github.com/abinash123hg"
              className="contact-value"
              target="_blank"
              rel="noreferrer"
            >
              github.com/abinash123hg
            </a>
          </div>
          <div className="contact-card">
            <div className="contact-label">Résumé — PDF</div>
            <a href="/Abinash-Swain-Resume.pdf" className="contact-value" target="_blank" rel="noreferrer">
              Download CV
            </a>
          </div>
        </div>
      </section>

      <PendulumFooter />
    </div>
  );
}