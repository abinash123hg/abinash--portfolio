import { useEffect, useRef } from "react";
import { createPendulum } from "./engine.js";
import "./pendulum.css";
import { PORTFOLIO_DATA } from "../data/portfolio";

const P = PORTFOLIO_DATA.personal;
const MAIL = `mailto:${P.email}`;
const LINKEDIN = P.linkedin;
const GITHUB = P.github;

const C = {
  bg: "#ff6a2b",
  ink: "#3a1306",
  paper: "#fff8f1",
  tile: "#2a0c03",
  bg2: "#2a1208",
};

const QUESTIONS = [
  { text: "Abinash Swain", link: "" },
  { text: "AI / ML developer", link: "" },
  { text: "RAG · Agents · MCP", link: "" },
  { text: "CUTM · CGPA 8.32", link: "" },
  { text: "Bhubaneswar", link: "" },
  { text: "Open to roles", link: "" },
];

const NAV = [
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "certs", label: "Certs" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
] as const;

function goTo(id: string) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
}

type Props = { onEnterPortfolio?: () => void };

export default function Landing({ onEnterPortfolio }: Props) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const hero = createPendulum(ref.current, {
      questions: QUESTIONS,
      answer: "I build AI",
      answerLink: "",
      colors: C,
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

  return (
    <div
      style={{
        background: C.bg,
        minHeight: "100svh",
        color: C.paper,
        fontFamily: "Archivo, system-ui, sans-serif",
        overflowX: "hidden",
      }}
    >
      {/* Top bar: brand + section clicks + actions */}
      <header
        style={{
          position: "sticky",
          top: 0,
          zIndex: 50,
          background: C.bg,
          borderBottom: "1px solid rgba(58,19,6,0.15)",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 10,
            padding: "10px 14px",
            flexWrap: "wrap",
          }}
        >
          <div
            style={{
              fontWeight: 900,
              fontSize: 16,
              letterSpacing: "-0.03em",
              display: "inline-flex",
              alignItems: "center",
              gap: 7,
              color: C.paper,
            }}
          >
            <span
              aria-hidden="true"
              style={{
                width: 12,
                height: 12,
                borderRadius: 3,
                background: C.tile,
                boxShadow: `inset 0 0 0 2px ${C.paper}`,
                flexShrink: 0,
              }}
            />
            <span>abinash</span>
            <b style={{ fontWeight: 500, opacity: 0.85 }}>swain</b>
          </div>

          <div style={{ display: "flex", gap: 6, alignItems: "center", flexShrink: 0 }}>
            <a href={LINKEDIN} style={chip(false)}>
              LinkedIn
            </a>
            <a href={MAIL} style={chip(true)}>
              Email
            </a>
            <button type="button" onClick={() => onEnterPortfolio?.()} style={chipPrimary}>
              Enter macOS / iOS
            </button>
          </div>
        </div>

        {/* Section links — click from top, scroll on same page */}
        <nav
          aria-label="Sections"
          style={{
            display: "flex",
            gap: 4,
            padding: "0 10px 10px",
            overflowX: "auto",
            WebkitOverflowScrolling: "touch",
            scrollbarWidth: "none",
          }}
        >
          {NAV.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => goTo(item.id)}
              style={{
                flexShrink: 0,
                border: "none",
                cursor: "pointer",
                padding: "7px 12px",
                borderRadius: 999,
                fontSize: 12,
                fontWeight: 700,
                background: "rgba(58,19,6,0.2)",
                color: C.paper,
              }}
            >
              {item.label}
            </button>
          ))}
        </nav>
      </header>

      {/* Pendulum hero */}
      <section
        ref={ref}
        className="pd pd-upper"
        style={
          {
            "--pd-font": "Archivo, system-ui, sans-serif",
            "--pd-track": "-0.035em",
          } as React.CSSProperties
        }
      >
        <div className="pd-wipe" />
        <div className="pd-glow" />
        <h1 className="pd-sr" data-sr>
          {P.name}. {P.role}. {P.location}.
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
              fontSize: 11,
              fontWeight: 600,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: C.paper,
            }}
          >
            {P.degree} · CGPA {P.cgpa}
          </span>
        </div>
      </section>

      <div style={{ background: C.bg, padding: "12px 16px 20px", display: "flex", justifyContent: "center" }}>
        <button type="button" onClick={() => onEnterPortfolio?.()} style={ctaBtn}>
          Enter macOS / iOS Portfolio
        </button>
      </div>

      {/* All sections on this same page */}
      <section
        style={{
          background: C.bg2,
          color: C.paper,
          padding: "28px 16px 56px",
          position: "relative",
          zIndex: 10,
        }}
      >
        <div style={{ maxWidth: 720, margin: "0 auto", display: "grid", gap: 36 }}>
          <div id="about" style={sectionAnchor}>
            <h2 style={h2}>About</h2>
            <p style={para}>{P.bio}</p>
            <p style={{ ...para, marginTop: 10 }}>{P.positioning}</p>
            <p style={{ ...para, marginTop: 10 }}>
              {P.degree} · {P.college} · CGPA {P.cgpa}
            </p>
            <p style={{ ...para, marginTop: 6 }}>
              {P.location} · {P.status}
            </p>
            <div style={tagRow}>
              {P.primaryAreas.map((a) => (
                <span key={a} style={tag}>
                  {a}
                </span>
              ))}
            </div>
          </div>

          <div id="projects" style={sectionAnchor}>
            <h2 style={h2}>Projects</h2>
            <div style={{ display: "grid", gap: 16 }}>
              {PORTFOLIO_DATA.projects.map((proj) => (
                <div key={proj.id}>
                  <h3 style={h3}>{proj.title}</h3>
                  <p style={para}>{proj.tagline}</p>
                  {proj.results ? <p style={{ ...para, marginTop: 6 }}>{proj.results}</p> : null}
                </div>
              ))}
            </div>
          </div>

          <div id="experience" style={sectionAnchor}>
            <h2 style={h2}>Experience</h2>
            <div style={{ display: "grid", gap: 16 }}>
              {PORTFOLIO_DATA.experience.map((e) => (
                <div key={e.id}>
                  <h3 style={h3}>
                    {e.role} · {e.company}
                  </h3>
                  <p style={{ ...para, opacity: 0.8, fontSize: 13 }}>
                    {e.period} · {e.location}
                  </p>
                  <p style={{ ...para, marginTop: 6 }}>{e.responsibilities.slice(0, 4).join(" ")}</p>
                </div>
              ))}
            </div>
          </div>

          <div id="certs" style={sectionAnchor}>
            <h2 style={h2}>Certifications</h2>
            <div style={{ display: "grid", gap: 14 }}>
              {PORTFOLIO_DATA.certifications.map((cert) => (
                <div key={cert.id}>
                  <h3 style={h3}>{cert.title}</h3>
                  <p style={{ ...para, opacity: 0.8, fontSize: 13 }}>
                    {cert.issuer} · {cert.date}
                  </p>
                  <p style={{ ...para, marginTop: 4 }}>{cert.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div id="skills" style={sectionAnchor}>
            <h2 style={h2}>Skills</h2>
            <div style={{ display: "grid", gap: 14 }}>
              {PORTFOLIO_DATA.skillsCategorized.map((cat) => (
                <div key={cat.category}>
                  <h3 style={h3}>{cat.category}</h3>
                  <div style={tagRow}>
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

          <div id="education" style={sectionAnchor}>
            <h2 style={h2}>Education</h2>
            <div style={{ display: "grid", gap: 12 }}>
              {PORTFOLIO_DATA.education.map((ed) => (
                <div key={ed.id}>
                  <h3 style={h3}>{ed.degree}</h3>
                  <p style={para}>
                    {[ed.specialization, ed.institution, ed.period, ed.cgpa ? `CGPA ${ed.cgpa}` : ""]
                      .filter(Boolean)
                      .join(" · ")}
                  </p>
                  {ed.focus ? <p style={{ ...para, marginTop: 4, opacity: 0.85 }}>{ed.focus}</p> : null}
                </div>
              ))}
            </div>
          </div>

          <div id="contact" style={sectionAnchor}>
            <h2 style={h2}>Contact</h2>
            <p style={para}>{P.email}</p>
            <p style={para}>{P.phone}</p>
            <p style={para}>{P.location}</p>
            <div style={{ marginTop: 18, display: "flex", flexWrap: "wrap", gap: 8 }}>
              <button type="button" onClick={() => onEnterPortfolio?.()} style={ctaBtn}>
                Enter macOS / iOS Portfolio
              </button>
              <a href={GITHUB} style={outlineBtn}>
                GitHub
              </a>
              <a href={LINKEDIN} style={outlineBtn}>
                LinkedIn
              </a>
              <a href={MAIL} style={outlineBtn}>
                Email
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

const sectionAnchor: React.CSSProperties = {
  scrollMarginTop: 96,
};

const h2: React.CSSProperties = {
  margin: "0 0 12px",
  fontSize: 20,
  fontWeight: 900,
  letterSpacing: "-0.03em",
};

const h3: React.CSSProperties = {
  margin: "0 0 4px",
  fontSize: 15,
  fontWeight: 700,
  letterSpacing: "-0.02em",
};

const para: React.CSSProperties = {
  margin: 0,
  fontSize: 14,
  lineHeight: 1.55,
  opacity: 0.92,
  fontWeight: 500,
};

const tagRow: React.CSSProperties = {
  marginTop: 10,
  display: "flex",
  flexWrap: "wrap",
  gap: 6,
};

const tag: React.CSSProperties = {
  padding: "5px 10px",
  borderRadius: 999,
  background: "rgba(255,255,255,0.1)",
  fontSize: 11,
  fontWeight: 600,
};

function chip(filled: boolean): React.CSSProperties {
  return {
    padding: "7px 10px",
    borderRadius: 999,
    border: filled ? "none" : `1px solid ${C.ink}`,
    background: filled ? C.ink : "transparent",
    color: filled ? C.paper : C.ink,
    fontWeight: 600,
    fontSize: 11,
    textDecoration: "none",
    whiteSpace: "nowrap",
  };
}

const chipPrimary: React.CSSProperties = {
  padding: "7px 12px",
  borderRadius: 999,
  border: "none",
  background: C.paper,
  color: C.ink,
  fontWeight: 700,
  fontSize: 11,
  cursor: "pointer",
  whiteSpace: "nowrap",
};

const ctaBtn: React.CSSProperties = {
  padding: "12px 22px",
  borderRadius: 999,
  border: "none",
  background: C.paper,
  color: C.ink,
  fontWeight: 700,
  fontSize: 14,
  cursor: "pointer",
};

const outlineBtn: React.CSSProperties = {
  padding: "12px 16px",
  borderRadius: 999,
  border: `1px solid ${C.paper}`,
  color: C.paper,
  fontWeight: 600,
  fontSize: 13,
  textDecoration: "none",
};
