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

const DEFAULT_QUESTIONS = [
  { text: "Abinash Swain", link: "" },
  { text: "AI / ML developer", link: "" },
  { text: "RAG · Agents · MCP", link: "" },
  { text: "CUTM · CGPA 8.32", link: "" },
  { text: "Bhubaneswar", link: "" },
  { text: "Open to roles", link: "" },
];

const THEMES: Theme[] = [
  {
    id: "agency",
    name: "Abinash",
    colors: { bg: "#ff6a2b", ink: "#3a1306", paper: "#fff8f1", tile: "#2a0c03", bg2: "#e85a1f" },
    wipe: false,
    letters: "AS",
    answer: "I build AI",
    questions: DEFAULT_QUESTIONS,
  },
  {
    id: "coffee",
    name: "Coffee",
    colors: { bg: "#f1e4d3", ink: "#5c3a1e", paper: "#1f1208", tile: "#2a1a10", bg2: "#e8d5bc" },
    wipe: false,
    letters: "AS",
    answer: "I build AI",
  },
  {
    id: "fashion",
    name: "Fashion",
    colors: { bg: "#111111", ink: "#c8c2b6", paper: "#f5f2ea", tile: "#e8e2d6", bg2: "#1c1c1c" },
    wipe: false,
    letters: "AS",
    answer: "I build AI",
  },
  {
    id: "gifts",
    name: "Gifts",
    colors: { bg: "#ff4fa0", ink: "#5a0b31", paper: "#fff3f9", tile: "#3a0620", bg2: "#e83d8a" },
    wipe: false,
    letters: "AS",
    answer: "I build AI",
  },
  {
    id: "fitness",
    name: "Fitness",
    colors: { bg: "#c6ff3d", ink: "#2a3a00", paper: "#0a1000", tile: "#0f1400", bg2: "#b3ef2a" },
    wipe: true,
    letters: "AS",
    answer: "I build AI",
  },
  {
    id: "bakery",
    name: "Bakery",
    colors: { bg: "#ffd8a8", ink: "#8a4a12", paper: "#2e1604", tile: "#4a2508", bg2: "#f5c78a" },
    wipe: false,
    letters: "AS",
    answer: "I build AI",
  },
  {
    id: "software",
    name: "Software",
    colors: { bg: "#2f5bff", ink: "#0b1b5c", paper: "#f2f5ff", tile: "#0d1640", bg2: "#1a3acc" },
    wipe: true,
    letters: "AS",
    answer: "I build AI",
  },
  {
    id: "pets",
    name: "Pets",
    colors: { bg: "#ffcc4d", ink: "#6b4a00", paper: "#1f1500", tile: "#2b1d00", bg2: "#f0b820" },
    wipe: false,
    letters: "AS",
    answer: "I build AI",
  },
];

const PRESETS: Colors[] = [
  { bg: "#ff6a2b", ink: "#3a1306", paper: "#fff8f1", tile: "#2a0c03", bg2: "#e85a1f" },
  { bg: "#7fbf3f", ink: "#173a0c", paper: "#f6ffe9", tile: "#123007", bg2: "#6aa82f" },
  { bg: "#2f5bff", ink: "#0b1b5c", paper: "#f2f5ff", tile: "#0d1640", bg2: "#1a3acc" },
  { bg: "#111111", ink: "#4a4a4a", paper: "#f5f2ea", tile: "#e8e2d6", bg2: "#1c1c1c" },
  { bg: "#f3eee6", ink: "#c8bfb2", paper: "#1b1a18", tile: "#1b1a18", bg2: "#e8e2d6" },
  { bg: "#ff4fa0", ink: "#5a0b31", paper: "#fff3f9", tile: "#3a0620", bg2: "#e83d8a" },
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

  // Theme + live custom state
  const [themeId, setThemeId] = useState("agency");
  const baseTheme = THEMES.find((t) => t.id === themeId) || THEMES[0];

  const [letters, setLetters] = useState(baseTheme.letters || "AS");
  const [answer, setAnswer] = useState(baseTheme.answer || "I build AI");
  const [questionsText, setQuestionsText] = useState(
    (baseTheme.questions || DEFAULT_QUESTIONS).map((q) => q.text).join("\n")
  );
  const [colors, setColors] = useState<Colors>(baseTheme.colors);
  const [wipe, setWipe] = useState(!!baseTheme.wipe);
  const [speed, setSpeed] = useState(1);
  const [tileScale, setTileScale] = useState(1);
  const [editOpen, setEditOpen] = useState(false);

  // When theme changes, reset live values to that theme
  useEffect(() => {
    const t = THEMES.find((x) => x.id === themeId) || THEMES[0];
    setLetters(t.letters || "AS");
    setAnswer(t.answer || "I build AI");
    setQuestionsText((t.questions || DEFAULT_QUESTIONS).map((q) => q.text).join("\n"));
    setColors(t.colors);
    setWipe(!!t.wipe);
    setSpeed(1);
    setTileScale(1);
  }, [themeId]);

  const questions = questionsText
    .split("\n")
    .map((t) => t.trim())
    .filter(Boolean)
    .map((text) => ({ text, link: "" }));

  const C = colors;

  // Create pendulum once
  useEffect(() => {
    if (!ref.current) return;
    const hero = createPendulum(ref.current, {
      questions: questions.length ? questions : DEFAULT_QUESTIONS,
      answer,
      answerLink: "",
      colors: C,
      letters,
      uppercase: true,
      speed,
      tileScale,
      wipe,
    });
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

  // Live update pendulum when any custom value changes
  useEffect(() => {
    if (!heroRef.current) return;
    heroRef.current.update({
      colors: C,
      wipe,
      letters,
      answer,
      questions: questions.length ? questions : DEFAULT_QUESTIONS,
      speed,
      tileScale,
    });
  }, [C, wipe, letters, answer, questionsText, speed, tileScale]);

  const btnPrimary: React.CSSProperties = {
    padding: "10px 18px",
    borderRadius: 999,
    border: "none",
    background: C.paper,
    color: C.ink,
    fontWeight: 700,
    fontSize: 13,
    cursor: "pointer",
    whiteSpace: "nowrap",
  };

  const btnSecondary: React.CSSProperties = {
    padding: "10px 16px",
    borderRadius: 999,
    border: `1.5px solid ${C.paper}`,
    background: "transparent",
    color: C.paper,
    fontWeight: 600,
    fontSize: 13,
    textDecoration: "none",
    whiteSpace: "nowrap",
  };

  const btnNav: React.CSSProperties = {
    flexShrink: 0,
    border: "none",
    cursor: "pointer",
    padding: "7px 12px",
    borderRadius: 999,
    fontSize: 12,
    fontWeight: 700,
    background: C.paper,
    color: C.ink,
  };

  const inputStyle: React.CSSProperties = {
    width: "100%",
    padding: "8px 10px",
    borderRadius: 9,
    border: "1px solid rgba(255,255,255,0.14)",
    background: "rgba(255,255,255,0.06)",
    color: "#fff",
    font: "13px/1.4 system-ui, sans-serif",
  };

  return (
    <div
      style={{
        background: C.bg,
        minHeight: "100svh",
        color: C.paper,
        fontFamily: "Archivo, system-ui, sans-serif",
        overflowX: "hidden",
        transition: "background 0.35s ease, color 0.35s ease",
      }}
    >
      {/* Theme bar */}
      <div
        style={{
          position: "sticky",
          top: 0,
          zIndex: 70,
          background: C.bg,
          borderBottom: `1px solid ${C.ink}22`,
          transition: "background 0.35s ease",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            padding: "10px 12px",
            maxWidth: 960,
            margin: "0 auto",
            overflowX: "auto",
            WebkitOverflowScrolling: "touch",
            scrollbarWidth: "none",
          }}
        >
          <span style={{ fontSize: 12, fontWeight: 700, opacity: 0.85, whiteSpace: "nowrap", color: C.paper }}>
            Theme
          </span>
          {THEMES.map((t) => {
            const active = themeId === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setThemeId(t.id)}
                aria-pressed={active}
                style={{
                  flex: "none",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  padding: "6px 11px",
                  borderRadius: 999,
                  border: active ? `1.5px solid ${C.paper}` : `1px solid ${C.paper}55`,
                  background: active ? C.paper : "transparent",
                  color: active ? C.ink : C.paper,
                  font: "600 12px/1 system-ui, sans-serif",
                  cursor: "pointer",
                }}
              >
                <span
                  style={{
                    width: 9,
                    height: 9,
                    borderRadius: "50%",
                    background: t.colors.bg,
                    boxShadow: `0 0 0 1px ${active ? C.ink : "rgba(0,0,0,0.25)"}`,
                  }}
                />
                {t.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* Brand + actions */}
      <header
        style={{
          position: "sticky",
          top: 0,
          zIndex: 60,
          background: C.bg,
          borderBottom: `1px solid ${C.ink}18`,
          transition: "background 0.35s ease",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 10,
            padding: "12px 14px",
            flexWrap: "wrap",
            maxWidth: 960,
            margin: "0 auto",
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
                width: 13,
                height: 13,
                borderRadius: 3,
                background: C.tile,
                boxShadow: `inset 0 0 0 2px ${C.paper}`,
                flexShrink: 0,
              }}
            />
            <span>abinash</span>
            <b style={{ fontWeight: 500, opacity: 0.9 }}>swain</b>
          </div>

          <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
            <a href={LINKEDIN} style={btnSecondary}>
              LinkedIn
            </a>
            <a href={MAIL} style={btnSecondary}>
              Email
            </a>
            <button type="button" onClick={() => onEnterPortfolio?.()} style={btnPrimary}>
              Enter Portfolio
            </button>
          </div>
        </div>

        <nav
          aria-label="Sections"
          style={{
            display: "flex",
            gap: 6,
            padding: "0 12px 12px",
            maxWidth: 960,
            margin: "0 auto",
            overflowX: "auto",
            WebkitOverflowScrolling: "touch",
            scrollbarWidth: "none",
          }}
        >
          {NAV.map((item) => (
            <button key={item.id} type="button" onClick={() => goTo(item.id)} style={btnNav}>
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
            <span data-q>{questions[0]?.text || "Abinash Swain"}</span>
          </p>
          <p className="pd-line pd-a">
            <span data-a>{answer}</span>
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

      <div
        style={{
          background: C.bg,
          padding: "16px 16px 24px",
          display: "flex",
          justifyContent: "center",
          transition: "background 0.35s ease",
        }}
      >
        <button
          type="button"
          onClick={() => onEnterPortfolio?.()}
          style={{ ...btnPrimary, padding: "13px 26px", fontSize: 15 }}
        >
          Enter Portfolio
        </button>
      </div>

      {/* Content sections */}
      <section
        style={{
          background: C.bg2,
          color: C.paper,
          padding: "32px 16px 64px",
          position: "relative",
          zIndex: 10,
          transition: "background 0.35s ease, color 0.35s ease",
        }}
      >
        <div style={{ maxWidth: 720, margin: "0 auto", display: "grid", gap: 40 }}>
          <Section id="about" title="About">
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
                <span key={a} style={tagStyle(C)}>
                  {a}
                </span>
              ))}
            </div>
          </Section>

          <Section id="projects" title="Projects">
            <div style={{ display: "grid", gap: 18 }}>
              {PORTFOLIO_DATA.projects.map((proj) => (
                <div key={proj.id}>
                  <h3 style={h3}>{proj.title}</h3>
                  <p style={para}>{proj.tagline}</p>
                  {proj.results ? <p style={{ ...para, marginTop: 6 }}>{proj.results}</p> : null}
                </div>
              ))}
            </div>
          </Section>

          <Section id="experience" title="Experience">
            <div style={{ display: "grid", gap: 18 }}>
              {PORTFOLIO_DATA.experience.map((e) => (
                <div key={e.id}>
                  <h3 style={h3}>
                    {e.role} · {e.company}
                  </h3>
                  <p style={{ ...para, opacity: 0.9, fontSize: 13 }}>
                    {e.period} · {e.location}
                  </p>
                  <p style={{ ...para, marginTop: 6 }}>{e.responsibilities.slice(0, 4).join(" ")}</p>
                </div>
              ))}
            </div>
          </Section>

          <Section id="certs" title="Certifications">
            <div style={{ display: "grid", gap: 16 }}>
              {PORTFOLIO_DATA.certifications.map((cert) => (
                <div key={cert.id}>
                  <h3 style={h3}>{cert.title}</h3>
                  <p style={{ ...para, opacity: 0.9, fontSize: 13 }}>
                    {cert.issuer} · {cert.date}
                  </p>
                  <p style={{ ...para, marginTop: 4 }}>{cert.description}</p>
                </div>
              ))}
            </div>
          </Section>

          <Section id="skills" title="Skills">
            <div style={{ display: "grid", gap: 16 }}>
              {PORTFOLIO_DATA.skillsCategorized.map((cat) => (
                <div key={cat.category}>
                  <h3 style={h3}>{cat.category}</h3>
                  <div style={tagRow}>
                    {cat.skills.map((s) => {
                      const name = "name" in s ? s.name : String(s);
                      return (
                        <span key={name} style={tagStyle(C)}>
                          {name}
                        </span>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </Section>

          <Section id="education" title="Education">
            <div style={{ display: "grid", gap: 14 }}>
              {PORTFOLIO_DATA.education.map((ed) => (
                <div key={ed.id}>
                  <h3 style={h3}>{ed.degree}</h3>
                  <p style={para}>
                    {[ed.specialization, ed.institution, ed.period, ed.cgpa ? `CGPA ${ed.cgpa}` : ""]
                      .filter(Boolean)
                      .join(" · ")
                    }
                  </p>
                  {ed.focus ? <p style={{ ...para, marginTop: 4, opacity: 0.9 }}>{ed.focus}</p> : null}
                </div>
              ))}
            </div>
          </Section>

          <Section id="contact" title="Contact">
            <p style={para}>{P.email}</p>
            <p style={para}>{P.phone}</p>
            <p style={para}>{P.location}</p>
            <div style={{ marginTop: 20, display: "flex", flexWrap: "wrap", gap: 10 }}>
              <button type="button" onClick={() => onEnterPortfolio?.()} style={btnPrimary}>
                Enter Portfolio
              </button>
              <a href={GITHUB} style={btnSecondary}>
                GitHub
              </a>
              <a href={LINKEDIN} style={btnSecondary}>
                LinkedIn
              </a>
              <a href={MAIL} style={btnSecondary}>
                Email
              </a>
            </div>
          </Section>
        </div>
      </section>

      {/* ========== CUSTOMISE BUTTON ========== */}
      <button
        type="button"
        onClick={() => setEditOpen((v) => !v)}
        style={{
          position: "fixed",
          right: 16,
          bottom: 16,
          zIndex: 80,
          display: "inline-flex",
          alignItems: "center",
          gap: 8,
          padding: "12px 16px",
          borderRadius: 999,
          border: 0,
          background: "#121212",
          color: "#fff",
          font: "600 14px/1 system-ui, sans-serif",
          boxShadow: "0 12px 30px -10px rgba(0,0,0,0.5)",
          cursor: "pointer",
        }}
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M12 20h9" />
          <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
        </svg>
        Customise
      </button>

      {/* ========== CUSTOMISE PANEL ========== */}
      {editOpen && (
        <div
          style={{
            position: "fixed",
            right: 16,
            bottom: 72,
            top: 16,
            zIndex: 81,
            width: "min(340px, calc(100vw - 32px))",
            display: "grid",
            gridTemplateRows: "auto minmax(0, 1fr)",
            background: "rgba(18,18,18,0.94)",
            color: "#f2f2f2",
            backdropFilter: "blur(18px)",
            WebkitBackdropFilter: "blur(18px)",
            border: "1px solid rgba(255,255,255,0.1)",
            borderRadius: 18,
            font: "13px/1.4 system-ui, sans-serif",
            boxShadow: "0 30px 80px -20px rgba(0,0,0,0.6)",
          }}
        >
          <header
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "14px 16px",
              borderBottom: "1px solid rgba(255,255,255,0.08)",
              fontSize: 15,
              fontWeight: 600,
            }}
          >
            <span>Customise</span>
            <button
              type="button"
              onClick={() => setEditOpen(false)}
              style={{ border: 0, background: "none", color: "#aaa", fontSize: 22, lineHeight: 1, cursor: "pointer" }}
            >
              ×
            </button>
          </header>

          <div style={{ overflow: "auto", padding: "6px 16px 18px" }}>
            <fieldset style={fieldsetStyle}>
              <legend style={legendStyle}>Tile letters</legend>
              <label style={labelStyle}>
                Up to 3 letters
                <input
                  style={inputStyle}
                  value={letters}
                  maxLength={3}
                  onChange={(e) => setLetters(e.target.value.toUpperCase())}
                />
              </label>
            </fieldset>

            <fieldset style={fieldsetStyle}>
              <legend style={legendStyle}>Questions (one per line)</legend>
              <textarea
                style={{ ...inputStyle, minHeight: 100, resize: "vertical" }}
                value={questionsText}
                onChange={(e) => setQuestionsText(e.target.value)}
              />
              <small style={{ color: "#8d8d8d", fontSize: 11.5 }}>Each line becomes a swinging question</small>
            </fieldset>

            <fieldset style={fieldsetStyle}>
              <legend style={legendStyle}>Answer</legend>
              <input style={inputStyle} value={answer} onChange={(e) => setAnswer(e.target.value)} />
            </fieldset>

            <fieldset style={fieldsetStyle}>
              <legend style={legendStyle}>Colours</legend>
              {(["bg", "ink", "paper", "tile", "bg2"] as const).map((key) => (
                <label
                  key={key}
                  style={{ display: "grid", gridTemplateColumns: "1fr auto", alignItems: "center", gap: 8, color: "#cfcfcf" }}
                >
                  <span style={{ textTransform: "capitalize" }}>{key}</span>
                  <input
                    type="color"
                    value={colors[key]}
                    onChange={(e) => setColors((c) => ({ ...c, [key]: e.target.value }))}
                    style={{
                      width: 40,
                      height: 28,
                      padding: 0,
                      border: "1px solid rgba(255,255,255,0.2)",
                      borderRadius: 7,
                      background: "none",
                      cursor: "pointer",
                    }}
                  />
                </label>
              ))}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: 6, marginTop: 8 }}>
                {PRESETS.map((p, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setColors(p)}
                    style={{
                      aspectRatio: "1",
                      borderRadius: 9,
                      border: "2px solid transparent",
                      background: p.bg,
                      cursor: "pointer",
                    }}
                    title="Apply preset"
                  />
                ))}
              </div>
            </fieldset>

            <fieldset style={fieldsetStyle}>
              <legend style={legendStyle}>Motion</legend>
              <label style={{ display: "grid", gridTemplateColumns: "auto 1fr", alignItems: "start", gap: 8, color: "#cfcfcf" }}>
                <input type="checkbox" checked={wipe} onChange={(e) => setWipe(e.target.checked)} />
                <span>
                  Wipe background
                  <small style={{ display: "block", color: "#8d8d8d", fontSize: 11.5 }}>
                    Cord also flips the second background colour
                  </small>
                </span>
              </label>
              <label style={labelStyle}>
                Speed ({speed.toFixed(1)})
                <input
                  type="range"
                  min={0.5}
                  max={1.8}
                  step={0.1}
                  value={speed}
                  onChange={(e) => setSpeed(Number(e.target.value))}
                  style={{ width: "100%", accentColor: "#ff8a4c" }}
                />
              </label>
              <label style={labelStyle}>
                Tile size ({tileScale.toFixed(1)})
                <input
                  type="range"
                  min={0.7}
                  max={1.5}
                  step={0.05}
                  value={tileScale}
                  onChange={(e) => setTileScale(Number(e.target.value))}
                  style={{ width: "100%", accentColor: "#ff8a4c" }}
                />
              </label>
            </fieldset>

            <button
              type="button"
              onClick={() => {
                const t = THEMES.find((x) => x.id === themeId) || THEMES[0];
                setLetters(t.letters || "AS");
                setAnswer(t.answer || "I build AI");
                setQuestionsText((t.questions || DEFAULT_QUESTIONS).map((q) => q.text).join("\n"));
                setColors(t.colors);
                setWipe(!!t.wipe);
                setSpeed(1);
                setTileScale(1);
              }}
              style={{
                marginTop: 14,
                width: "100%",
                padding: 10,
                borderRadius: 10,
                border: "1px solid rgba(255,255,255,0.14)",
                background: "none",
                color: "#ddd",
                font: "inherit",
                cursor: "pointer",
              }}
            >
              Reset to theme defaults
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <div id={id} style={{ scrollMarginTop: 140 }}>
      <h2 style={h2}>{title}</h2>
      {children}
    </div>
  );
}

const h2: React.CSSProperties = { margin: "0 0 12px", fontSize: 20, fontWeight: 900, letterSpacing: "-0.03em" };
const h3: React.CSSProperties = { margin: "0 0 4px", fontSize: 15, fontWeight: 700, letterSpacing: "-0.02em" };
const para: React.CSSProperties = { margin: 0, fontSize: 14, lineHeight: 1.55, fontWeight: 500 };
const tagRow: React.CSSProperties = { marginTop: 10, display: "flex", flexWrap: "wrap", gap: 6 };

const fieldsetStyle: React.CSSProperties = {
  border: 0,
  margin: 0,
  padding: "12px 0 4px",
  display: "grid",
  gap: 10,
  borderBottom: "1px solid rgba(255,255,255,0.06)",
};
const legendStyle: React.CSSProperties = {
  padding: 0,
  marginBottom: 4,
  fontSize: 11,
  fontWeight: 700,
  letterSpacing: "0.12em",
  textTransform: "uppercase",
  color: "#8d8d8d",
};
const labelStyle: React.CSSProperties = { display: "grid", gap: 5, color: "#cfcfcf" };

function tagStyle(C: Colors): React.CSSProperties {
  return {
    padding: "5px 11px",
    borderRadius: 999,
    background: C.paper,
    color: C.ink,
    fontSize: 11,
    fontWeight: 600,
  };
}
