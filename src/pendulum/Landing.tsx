import { useEffect, useRef, useState } from "react";
import { createPendulum } from "./engine.js";
import "./pendulum.css";
import { PORTFOLIO_DATA } from "../data/portfolio";

const P = PORTFOLIO_DATA.personal;
const MAIL = `mailto:${P.email}`;
const LINKEDIN = P.linkedin;
const GITHUB = P.github;

type Colors = { bg: string; ink: string; paper: string; tile: string; bg2: string };

type Theme = {
  id: string;
  name: string;
  colors: Colors;
  wipe?: boolean;
  questions?: { text: string; link: string }[];
  answer?: string;
  letters?: string;
};

const THEMES: Theme[] = [
  {
    id: "agency",
    name: "Abinash",
    colors: { bg: "#ff6a2b", ink: "#3a1306", paper: "#fff8f1", tile: "#2a0c03", bg2: "#2a1208" },
    wipe: false,
    letters: "AS",
    answer: "I build AI",
    questions: [
      { text: "Abinash Swain", link: "" },
      { text: "AI / ML developer", link: "" },
      { text: "RAG · Agents · MCP", link: "" },
      { text: "CUTM · CGPA 8.32", link: "" },
      { text: "Bhubaneswar", link: "" },
      { text: "Open to roles", link: "" },
    ],
  },
  {
    id: "coffee",
    name: "Coffee",
    colors: { bg: "#f1e4d3", ink: "#c49a72", paper: "#2a1a10", tile: "#2a1a10", bg2: "#2a1a10" },
    wipe: false,
    letters: "AS",
    answer: "I build AI",
    questions: [
      { text: "Need an AI model?", link: "" },
      { text: "Need data insights?", link: "" },
      { text: "Need computer vision?", link: "" },
      { text: "Need a Streamlit app?", link: "" },
      { text: "Need RAG / agents?", link: "" },
    ],
  },
  {
    id: "fashion",
    name: "Fashion",
    colors: { bg: "#111111", ink: "#5a5a5a", paper: "#f5f2ea", tile: "#e8e2d6", bg2: "#e8e2d6" },
    wipe: false,
    letters: "AS",
    answer: "I build AI",
  },
  {
    id: "gifts",
    name: "Gifts",
    colors: { bg: "#ff4fa0", ink: "#5a0b31", paper: "#fff3f9", tile: "#3a0620", bg2: "#2b0717" },
    wipe: false,
    letters: "AS",
    answer: "I build AI",
  },
  {
    id: "fitness",
    name: "Fitness",
    colors: { bg: "#c6ff3d", ink: "#4a6300", paper: "#0f1400", tile: "#0f1400", bg2: "#0f1400" },
    wipe: true,
    letters: "AS",
    answer: "I build AI",
  },
  {
    id: "bakery",
    name: "Bakery",
    colors: { bg: "#ffd8a8", ink: "#c0752a", paper: "#4a2508", tile: "#4a2508", bg2: "#4a2508" },
    wipe: false,
    letters: "AS",
    answer: "I build AI",
  },
  {
    id: "software",
    name: "Software",
    colors: { bg: "#2f5bff", ink: "#0b1b5c", paper: "#f2f5ff", tile: "#0d1640", bg2: "#ffd23f" },
    wipe: true,
    letters: "AS",
    answer: "I build AI",
  },
  {
    id: "pets",
    name: "Pets",
    colors: { bg: "#ffcc4d", ink: "#9a6a00", paper: "#2b1d00", tile: "#2b1d00", bg2: "#2b1d00" },
    wipe: false,
    letters: "AS",
    answer: "I build AI",
  },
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
  const heroRef = useRef<ReturnType<typeof createPendulum> | null>(null);
  const [themeKey, setThemeKey] = useState<ThemeKey>("agency");
  const theme = THEMES[themeKey];
  const C = theme.colors;
  const questions = theme.questions.map((text) => ({ text, link: "" }));
  const heroRef = useRef<ReturnType<typeof createPendulum> | null>(null);
  const [themeId, setThemeId] = useState("agency");
  const theme = THEMES.find((t) => t.id === themeId) || THEMES[0];
  const C = theme.colors;

  // Create pendulum once
  useEffect(() => {
    if (!ref.current) return;
    const hero = createPendulum(ref.current, {
      questions: theme.questions || THEMES[0].questions,
      answer: theme.answer || "I build AI",
      answerLink: "",
      colors: C,
      letters: theme.letters || "AS",
      uppercase: true,
      speed: 1,
      tileScale: 1,
      wipe: !!theme.wipe,
    });
    heroRef.current = hero;

    heroRef.current = hero;
    const hit = ref.current.querySelector(".pd-hit") as HTMLElement | null;
    if (hit) {
      hit.removeAttribute("href");
      hit.style.pointerEvents = "none";
      hit.setAttribute("aria-hidden", "true");
    }

    return () => {
      hero.destroy();
      heroRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Update pendulum when theme changes
  useEffect(() => {
    if (!heroRef.current) return;
    heroRef.current.update({
      colors: C,
      wipe: !!theme.wipe,
      letters: theme.letters || "AS",
      answer: theme.answer || "I build AI",
      questions: theme.questions || THEMES[0].questions,
    });
  }, [themeId, C, theme]);

  return (
    <div
      style={{
        background: C.bg,
        minHeight: "100svh",
        color: C.paper,
        fontFamily: "Archivo, system-ui, sans-serif",
        overflowX: "hidden",
        transition: "background 0.4s ease, color 0.4s ease",
      }}
    >
      {/* Theme switcher */}
      <div
        style={{
          position: "fixed",
          left: "50%",
          transform: "translateX(-50%)",
          top: 12,
          zIndex: 60,
          display: "flex",
          alignItems: "center",
          gap: 8,
          maxWidth: "calc(100vw - 24px)",
          padding: "6px 8px 6px 14px",
          borderRadius: 999,
          background: "rgba(18,18,18,0.88)",
          backdropFilter: "blur(14px)",
          WebkitBackdropFilter: "blur(14px)",
          font: "600 12px/1 system-ui, sans-serif",
          color: "#bdbdbd",
          boxShadow: "0 12px 30px -10px rgba(0,0,0,0.5)",
        }}
      >
        <span style={{ whiteSpace: "nowrap", opacity: 0.9 }}>Theme</span>
        <div style={{ display: "flex", gap: 4, overflowX: "auto", scrollbarWidth: "none" }}>
          {THEMES.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setThemeId(t.id)}
              aria-pressed={themeId === t.id}
              style={{
                flex: "none",
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                padding: "7px 11px",
                borderRadius: 999,
                border: 0,
                background: themeId === t.id ? "#fff" : "transparent",
                color: themeId === t.id ? "#111" : "#e8e8e8",
                font: "inherit",
                cursor: "pointer",
                transition: "background 0.2s",
              }}
            >
              <span
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: "50%",
                  background: t.colors.bg,
                  boxShadow: "0 0 0 1px rgba(255,255,255,0.25)",
                }}
              />
              {t.name}
            </button>
          ))}
        </div>
      </div>

      {/* Top bar */}
      <header
        style={{
          position: "sticky",
          top: 0,
          zIndex: 50,
          background: C.bg,
          borderBottom: `1px solid ${C.ink}26`,
          paddingTop: 56,
          transition: "background 0.4s ease",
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
            <a href={LINKEDIN} style={chip(false, C)}>
              LinkedIn
            </a>
            <a href={MAIL} style={chip(true, C)}>
              Email
            </a>
            <button type="button" onClick={() => onEnterPortfolio?.()} style={chipPrimary(C)}>
              Enter Portfolio
            </button>
          </div>
        </div>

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
                background: `${C.ink}33`,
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
            <span data-q>{(theme.questions || THEMES[0].questions!)[0].text}</span>
          </p>
          <p className="pd-line pd-a">
            <span data-a>{theme.answer || "I build AI"}</span>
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

      <div style={{ background: C.bg, padding: "12px 16px 20px", display: "flex", justifyContent: "center", transition: "background 0.4s ease" }}>
        <button type="button" onClick={() => onEnterPortfolio?.()} style={ctaBtn(C)}>
          Enter Portfolio
        </button>
      </div>

      {/* All personal sections on the same page */}
      <section
        style={{
          background: C.bg2,
          color: C.paper,
          padding: "28px 16px 56px",
          position: "relative",
          zIndex: 10,
          transition: "background 0.4s ease, color 0.4s ease",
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
          </div>
        </div>
      </section>
    </div>
  );
}

const sectionAnchor: React.CSSProperties = { scrollMarginTop: 120 };
const h2: React.CSSProperties = { margin: "0 0 12px", fontSize: 20, fontWeight: 900, letterSpacing: "-0.03em" };
const h3: React.CSSProperties = { margin: "0 0 4px", fontSize: 15, fontWeight: 700, letterSpacing: "-0.02em" };
const para: React.CSSProperties = { margin: 0, fontSize: 14, lineHeight: 1.55, opacity: 0.92, fontWeight: 500 };
const tagRow: React.CSSProperties = { marginTop: 10, display: "flex", flexWrap: "wrap", gap: 6 };
const tag: React.CSSProperties = { padding: "5px 10px", borderRadius: 999, background: "rgba(255,255,255,0.1)", fontSize: 11, fontWeight: 600 };

function chip(filled: boolean, C: Colors): React.CSSProperties {
  return {
    padding: "7px 10px",
    borderRadius: 999,
    border: filled ? "none" : "1px solid var(--theme-ink)",
    background: filled ? "var(--theme-ink)" : "transparent",
    color: filled ? "var(--theme-paper)" : "var(--theme-ink)",
    fontWeight: 600,
    fontSize: 11,
    textDecoration: "none",
    whiteSpace: "nowrap",
  };
}

function chipPrimary(C: Colors): React.CSSProperties {
  return {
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
}

function ctaBtn(C: Colors): React.CSSProperties {
  return {
    padding: "12px 22px",
    borderRadius: 999,
    border: "none",
    background: C.paper,
    color: C.ink,
    fontWeight: 700,
    fontSize: 14,
    cursor: "pointer",
  };
}

function outlineBtn(C: Colors): React.CSSProperties {
  return {
    padding: "12px 16px",
    borderRadius: 999,
    border: `1px solid ${C.paper}`,
    color: C.paper,
    fontWeight: 600,
    fontSize: 13,
    textDecoration: "none",
  };
}const C = { bg: "#ff6a2b", ink: "#3a1306", paper: "#fff8f1", tile: "#2a0c03", bg2: "#241008" };
const THEMES = {
 agency: { label: "Agency", colors: C, answer: "I build AI.", questions: ["Need an AI solution?", "Need a website?", "Need a smart app?", "Want to automate work?"] },
 fashion: { label: "Fashion", colors: { bg: "#111111", ink: "#5a5a5a", paper: "#f5f2ea", tile: "#e8e2d6", bg2: "#e8e2d6" }, answer: "Style meets intelligence.", questions: ["Need a fresh look?", "Need a new direction?", "Ready to stand out?", "Let's create something."] },
 fitness: { label: "Fitness", colors: { bg: "#c6ff3d", ink: "#4a6300", paper: "#0f1400", tile: "#0f1400", bg2: "#0f1400" }, answer: "Let's get stronger.", questions: ["Need a smarter model?", "Need better insights?", "Ready to level up?", "Need a training plan?"] },
 gifts: { label: "Gifts", colors: { bg: "#ff4fa0", ink: "#5a0b31", paper: "#fff3f9", tile: "#3a0620", bg2: "#2b0717" }, answer: "Made with purpose.", questions: ["Looking for ideas?", "Need a unique solution?", "Have a big idea?", "Need a project built?"] },
 bakery: { label: "Bakery", colors: { bg: "#ffd8a8", ink: "#c0752a", paper: "#4a2508", tile: "#4a2508", bg2: "#4a2508" }, answer: "Fresh ideas, daily.", questions: ["Cooking up an idea?", "Need a fresh start?", "Want something original?", "Ready to build?"] },
 coffee: { label: "Coffee", colors: { bg: "#f1e4d3", ink: "#c49a72", paper: "#2a1a10", tile: "#2a1a10", bg2: "#2a1a10" }, answer: "Brew something great.", questions: ["Need a fresh idea?", "Need a smarter workflow?", "Want to build faster?", "Ready for innovation?"] },
 software: { label: "Software", colors: { bg: "#2f5bff", ink: "#0b1b5c", paper: "#f2f5ff", tile: "#0d1640", bg2: "#ffd23f" }, answer: "I build it.", questions: ["Need an AI assistant?", "Need a RAG system?", "Need data insights?", "Need automation?"] },
 pets: { label: "Pets", colors: { bg: "#ffcc4d", ink: "#9a6a00", paper: "#2b1d00", tile: "#2b1d00", bg2: "#2b1d00" }, answer: "Always curious.", questions: ["Curious about AI?", "Need a helpful agent?", "Want smarter tools?", "Let's build together."] },
} as const;
type ThemeKey = keyof typeof THEMES;
