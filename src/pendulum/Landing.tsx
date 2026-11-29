import { useEffect, useRef } from "react";
import { createPendulum } from "./engine.js";
import "./pendulum.css";
import { PORTFOLIO_DATA } from "../data/portfolio";

const P = PORTFOLIO_DATA.personal;
const MAIL = `mailto:${P.email}`;
const LINKEDIN = P.linkedin;
const GITHUB = P.github;

/** One colour for the whole page */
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
      {/* Header — compact, no overlap */}
      <header
        style={{
          position: "relative",
          zIndex: 40,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 10,
          padding: "12px 16px",
          background: C.bg,
        }}
      >
        <div
          style={{
            fontWeight: 900,
            fontSize: 17,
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
          <a href={LINKEDIN} style={chip(C, false)}>
            LinkedIn
          </a>
          <a href={MAIL} style={chip(C, true)}>
            Email
          </a>
          <button type="button" onClick={() => onEnterPortfolio?.()} style={chipPrimary(C)}>
            Enter
          </button>
        </div>
      </header>

      {/* Hero only — fixed height, no content mixed in */}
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
              opacity: 0.95,
            }}
          >
            {P.degree} · CGPA {P.cgpa}
          </span>
        </div>
      </section>

      {/* CTA strip — separate from hero so no overlap */}
      <div
        style={{
          background: C.bg,
          padding: "12px 16px 20px",
          display: "flex",
          justifyContent: "center",
        }}
      >
        <button type="button" onClick={() => onEnterPortfolio?.()} style={ctaBtn(C)}>
          Enter Portfolio
        </button>
      </div>

      {/* Content — same page colour family, clear separation */}
      <section
        style={{
          background: C.bg2,
          color: C.paper,
          padding: "28px 16px 48px",
          position: "relative",
          zIndex: 10,
        }}
      >
        <div style={{ maxWidth: 720, margin: "0 auto", display: "grid", gap: 32 }}>
          <Block title="About">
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
          </Block>

          <Block title="Projects">
            <div style={{ display: "grid", gap: 16 }}>
              {PORTFOLIO_DATA.projects.map((proj) => (
                <div key={proj.id}>
                  <h3 style={h3}>{proj.title}</h3>
                  <p style={para}>{proj.tagline}</p>
                  {proj.results ? <p style={{ ...para, marginTop: 6 }}>{proj.results}</p> : null}
                </div>
              ))}
            </div>
          </Block>

          <Block title="Experience">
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
          </Block>

          <Block title="Certifications">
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
          </Block>

          <Block title="Skills">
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
          </Block>

          <Block title="Education">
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
          </Block>

          <Block title="Contact">
            <p style={para}>{P.email}</p>
            <p style={para}>{P.phone}</p>
            <p style={para}>{P.location}</p>
            <div style={{ marginTop: 18, display: "flex", flexWrap: "wrap", gap: 8 }}>
              <button type="button" onClick={() => onEnterPortfolio?.()} style={ctaBtn(C)}>
                Enter Portfolio
              </button>
              <a href={GITHUB} style={outlineBtn(C)}>
                GitHub
              </a>
              <a href={LINKEDIN} style={outlineBtn(C)}>
                LinkedIn
              </a>
              <a href={MAIL} style={outlineBtn(C)}>
                Email
              </a>
            </div>
          </Block>
        </div>
      </section>
    </div>
  );
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2
        style={{
          margin: "0 0 12px",
          fontSize: 20,
          fontWeight: 900,
          letterSpacing: "-0.03em",
          color: C.paper,
        }}
      >
        {title}
      </h2>
      {children}
    </div>
  );
}

const para: React.CSSProperties = {
  margin: 0,
  fontSize: 14,
  lineHeight: 1.55,
  opacity: 0.92,
  fontWeight: 500,
};

const h3: React.CSSProperties = {
  margin: "0 0 4px",
  fontSize: 15,
  fontWeight: 700,
  letterSpacing: "-0.02em",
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

function chip(c: typeof C, filled: boolean): React.CSSProperties {
  return {
    padding: "7px 10px",
    borderRadius: 999,
    border: filled ? "none" : `1px solid ${c.ink}`,
    background: filled ? c.ink : "transparent",
    color: filled ? c.paper : c.ink,
    fontWeight: 600,
    fontSize: 11,
    textDecoration: "none",
    whiteSpace: "nowrap",
  };
}

function chipPrimary(c: typeof C): React.CSSProperties {
  return {
    padding: "7px 12px",
    borderRadius: 999,
    border: "none",
    background: c.paper,
    color: c.ink,
    fontWeight: 700,
    fontSize: 11,
    cursor: "pointer",
    whiteSpace: "nowrap",
  };
}

function ctaBtn(c: typeof C): React.CSSProperties {
  return {
    padding: "12px 22px",
    borderRadius: 999,
    border: "none",
    background: c.paper,
    color: c.ink,
    fontWeight: 700,
    fontSize: 14,
    cursor: "pointer",
  };
}

function outlineBtn(c: typeof C): React.CSSProperties {
  return {
    padding: "12px 16px",
    borderRadius: 999,
    border: `1px solid ${c.paper}`,
    color: c.paper,
    fontWeight: 600,
    fontSize: 13,
    textDecoration: "none",
  };
}
