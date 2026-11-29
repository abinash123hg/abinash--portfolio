import { useEffect, useRef } from "react";
import { createPendulum } from "./engine.js";
import "./pendulum.css";
import { PORTFOLIO_DATA } from "../data/portfolio";

const P = PORTFOLIO_DATA.personal;
const MAIL = `mailto:${P.email}`;
const LINKEDIN = P.linkedin;
const GITHUB = P.github;

const COLORS = {
  bg: "#ff6a2b",
  ink: "#3a1306",
  paper: "#fff8f1",
  tile: "#2a0c03",
  bg2: "#241008",
};

const QUESTIONS = [
  { text: "Abinash Swain", link: "" },
  { text: "AI / ML developer", link: "" },
  { text: "RAG · Agents · MCP", link: "" },
  { text: "CUTM · CGPA 8.32", link: "" },
  { text: "Bhubaneswar", link: "" },
  { text: "Open to roles", link: "" },
];

type Props = {
  onEnterPortfolio?: () => void;
};

export default function Landing({ onEnterPortfolio }: Props) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const hero = createPendulum(ref.current, {
      questions: QUESTIONS,
      answer: "I build AI",
      answerLink: "",
      colors: COLORS,
      letters: "AS",
      uppercase: true,
      speed: 1,
      tileScale: 1,
      wipe: false,
    });

    const hit = ref.current.querySelector(".pd-hit") as HTMLElement | null;
    if (hit) {
      hit.removeAttribute("href");
      hit.style.pointerEvents = "none";
      hit.setAttribute("aria-hidden", "true");
    }

    return () => hero.destroy();
  }, []);

  const c = COLORS;

  return (
    <div style={{ background: c.bg, minHeight: "100svh", color: c.paper, fontFamily: "Archivo, system-ui, sans-serif" }}>
      <header
        style={{
          position: "sticky",
          top: 0,
          zIndex: 30,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 12,
          padding: "14px clamp(14px, 3vw, 32px)",
          flexWrap: "wrap",
          background: `linear-gradient(${c.bg}f0, ${c.bg}a0)`,
          backdropFilter: "blur(12px)",
        }}
      >
        <div
          style={{
            color: c.paper,
            fontWeight: 900,
            fontSize: 18,
            letterSpacing: "-0.03em",
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
          }}
        >
          <span
            aria-hidden="true"
            style={{
              width: 14,
              height: 14,
              borderRadius: 4,
              background: c.tile,
              boxShadow: `inset 0 0 0 2.5px ${c.paper}`,
            }}
          />
          <span>abinash</span>
          <b style={{ fontWeight: 500, opacity: 0.85 }}>swain</b>
        </div>

        <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
          <a
            href={LINKEDIN}
            style={{
              padding: "8px 12px",
              borderRadius: 999,
              border: `1px solid ${c.ink}`,
              color: c.ink,
              fontWeight: 600,
              fontSize: 12,
              textDecoration: "none",
            }}
          >
            LinkedIn
          </a>
          <a
            href={MAIL}
            style={{
              padding: "8px 12px",
              borderRadius: 999,
              background: c.ink,
              color: c.paper,
              fontWeight: 600,
              fontSize: 12,
              textDecoration: "none",
            }}
          >
            Email
          </a>
          <button
            type="button"
            onClick={() => onEnterPortfolio?.()}
            style={{
              padding: "8px 14px",
              borderRadius: 999,
              background: c.paper,
              color: c.ink,
              fontWeight: 700,
              fontSize: 12,
              border: "none",
              cursor: "pointer",
              boxShadow: "0 6px 18px rgba(0,0,0,0.18)",
            }}
          >
            Enter Portfolio
          </button>
        </div>
      </header>

      <section
        ref={ref}
        className="pd pd-upper"
        style={
          {
            "--pd-font": "Archivo, system-ui, sans-serif",
            "--pd-track": "-0.035em",
            minHeight: "70svh",
            height: "70svh",
          } as React.CSSProperties
        }
      >
        <div className="pd-wipe" />
        <div className="pd-glow" />
        <h1 className="pd-sr" data-sr>
          {P.name}. {P.role}. {P.location}. {P.headline}
        </h1>
        <div className="pd-lines" aria-hidden="true">
          <p className="pd-line pd-q">
            <span data-q>{QUESTIONS[0].text}</span>
          </p>
          <p className="pd-line pd-a">
            <span data-a>I build AI</span>
          </p>
        </div>
        <span className="pd-hit" aria-hidden="true" style={{ pointerEvents: "none" }} />
        <div className="pd-shadow" />
        <svg className="pd-cord" aria-hidden="true">
          <line />
          <circle r="3.4" />
        </svg>
        <canvas className="pd-gl" />
        <span className="pd-grab" />
        <div className="pd-foot">
          <span
            style={{
              fontSize: 12,
              fontWeight: 600,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: c.paper,
            }}
          >
            {P.degree} · CGPA {P.cgpa}
          </span>
          <button
            type="button"
            onClick={() => onEnterPortfolio?.()}
            style={{
              marginTop: 6,
              padding: "11px 20px",
              borderRadius: 999,
              background: c.paper,
              color: c.ink,
              fontWeight: 700,
              fontSize: 13,
              border: "none",
              cursor: "pointer",
              boxShadow: "0 10px 28px rgba(0,0,0,0.2)",
            }}
          >
            Enter Portfolio
          </button>
        </div>
      </section>

      {/* Your details only */}
      <section
        style={{
          position: "relative",
          zIndex: 10,
          padding: "32px clamp(16px, 4vw, 48px) 56px",
          background: c.bg2,
          color: c.paper,
        }}
      >
        <div style={{ maxWidth: 820, margin: "0 auto", display: "grid", gap: 36 }}>
          {/* About */}
          <div>
            <h2 style={h2}>About</h2>
            <p style={p}>{P.bio}</p>
            <p style={{ ...p, marginTop: 10 }}>{P.positioning}</p>
            <p style={{ ...p, marginTop: 10 }}>
              {P.degree} · {P.college} · CGPA {P.cgpa}
            </p>
            <p style={{ ...p, marginTop: 6 }}>
              {P.location} · {P.status}
            </p>
            <div style={tags}>
              {P.primaryAreas.map((a) => (
                <span key={a} style={tag}>
                  {a}
                </span>
              ))}
            </div>
          </div>

          {/* Projects */}
          <div>
            <h2 style={h2}>Projects</h2>
            <div style={{ display: "grid", gap: 16 }}>
              {PORTFOLIO_DATA.projects.map((proj) => (
                <div key={proj.id}>
                  <h3 style={h3}>{proj.title}</h3>
                  <p style={p}>{proj.tagline}</p>
                  {proj.results ? <p style={{ ...p, marginTop: 6 }}>{proj.results}</p> : null}
                </div>
              ))}
            </div>
          </div>

          {/* Experience */}
          <div>
            <h2 style={h2}>Experience</h2>
            <div style={{ display: "grid", gap: 16 }}>
              {PORTFOLIO_DATA.experience.map((e) => (
                <div key={e.id}>
                  <h3 style={h3}>
                    {e.role} · {e.company}
                  </h3>
                  <p style={{ ...p, opacity: 0.8, fontSize: 13 }}>
                    {e.period} · {e.location}
                  </p>
                  <p style={{ ...p, marginTop: 6 }}>{e.responsibilities.slice(0, 4).join(" ")}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div>
            <h2 style={h2}>Certifications</h2>
            <div style={{ display: "grid", gap: 14 }}>
              {PORTFOLIO_DATA.certifications.map((cert) => (
                <div key={cert.id}>
                  <h3 style={h3}>{cert.title}</h3>
                  <p style={{ ...p, opacity: 0.8, fontSize: 13 }}>
                    {cert.issuer} · {cert.date}
                  </p>
                  <p style={{ ...p, marginTop: 4 }}>{cert.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Skills */}
          <div>
            <h2 style={h2}>Skills</h2>
            <div style={{ display: "grid", gap: 14 }}>
              {PORTFOLIO_DATA.skillsCategorized.map((cat) => (
                <div key={cat.category}>
                  <h3 style={h3}>{cat.category}</h3>
                  <div style={tags}>
                    {cat.skills.map((s) => {
                      const name = "name" in s ? s.name : String(s);
                      return (
                        <span key={name} style={tag}>
                          {name}
                        </span>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div>
            <h2 style={h2}>Education</h2>
            <div style={{ display: "grid", gap: 12 }}>
              {PORTFOLIO_DATA.education.map((ed) => (
                <div key={ed.id}>
                  <h3 style={h3}>{ed.degree}</h3>
                  <p style={p}>
                    {[ed.specialization, ed.institution, ed.period, ed.cgpa ? `CGPA ${ed.cgpa}` : ""]
                      .filter(Boolean)
                      .join(" · ")}
                  </p>
                  {ed.focus ? <p style={{ ...p, marginTop: 4, opacity: 0.85 }}>{ed.focus}</p> : null}
                </div>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h2 style={h2}>Contact</h2>
            <p style={p}>{P.email}</p>
            <p style={p}>{P.phone}</p>
            <p style={p}>{P.location}</p>
            <div style={{ marginTop: 20, display: "flex", flexWrap: "wrap", gap: 10 }}>
              <button
                type="button"
                onClick={() => onEnterPortfolio?.()}
                style={{
                  padding: "12px 20px",
                  borderRadius: 999,
                  background: c.paper,
                  color: c.ink,
                  fontWeight: 700,
                  fontSize: 14,
                  border: "none",
                  cursor: "pointer",
                }}
              >
                Enter Portfolio
              </button>
              <a href={GITHUB} style={btnOutline(c)}>
                GitHub
              </a>
              <a href={LINKEDIN} style={btnOutline(c)}>
                LinkedIn
              </a>
              <a href={MAIL} style={btnOutline(c)}>
                Email
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

const h2: React.CSSProperties = {
  margin: "0 0 12px",
  fontSize: 22,
  fontWeight: 900,
  letterSpacing: "-0.03em",
};

const h3: React.CSSProperties = {
  margin: "0 0 4px",
  fontSize: 16,
  fontWeight: 700,
  letterSpacing: "-0.02em",
};

const p: React.CSSProperties = {
  margin: 0,
  fontSize: 15,
  lineHeight: 1.55,
  opacity: 0.92,
  fontWeight: 500,
};

const tags: React.CSSProperties = {
  marginTop: 12,
  display: "flex",
  flexWrap: "wrap",
  gap: 8,
};

const tag: React.CSSProperties = {
  padding: "6px 12px",
  borderRadius: 999,
  background: "rgba(255,255,255,0.1)",
  fontSize: 12,
  fontWeight: 600,
};

function btnOutline(c: typeof COLORS): React.CSSProperties {
  return {
    padding: "12px 18px",
    borderRadius: 999,
    border: `1px solid ${c.paper}`,
    color: c.paper,
    fontWeight: 600,
    fontSize: 14,
    textDecoration: "none",
  };
}
