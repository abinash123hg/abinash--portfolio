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

/**
 * Every theme is tuned so:
 * - paper has strong contrast on both bg and bg2
 * - tags / buttons stay readable
 * - whole page (hero + sections) feels consistent
 */
const THEMES: Theme[] = [
  {
    id: "agency",
    name: "Abinash",
    colors: { bg: "#ff6a2b", ink: "#3a1306", paper: "#fff8f1", tile: "#2a0c03", bg2: "#241008" },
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
    // Light warm bg → dark brown text for strong readability
    colors: { bg: "#f1e4d3", ink: "#5c3a1e", paper: "#1f1208", tile: "#2a1a10", bg2: "#e8d5bc" },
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
    // Near-black bg → warm off-white text
    colors: { bg: "#111111", ink: "#c8c2b6", paper: "#f5f2ea", tile: "#e8e2d6", bg2: "#1c1c1c" },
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
    // Bright lime → almost black text (high contrast)
    colors: { bg: "#c6ff3d", ink: "#2a3a00", paper: "#0a1000", tile: "#0f1400", bg2: "#b3ef2a" },
    wipe: true,
    letters: "AS",
    answer: "I build AI",
  },
  {
    id: "bakery",
    name: "Bakery",
    // Warm peach → deep brown text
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
    // Bright yellow → deep brown text
    colors: { bg: "#ffcc4d", ink: "#6b4a00", paper: "#1f1500", tile: "#2b1d00", bg2: "#f0b820" },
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
  const [themeId, setThemeId] = useState("agency");
  const theme = THEMES.find((t) => t.id === themeId) || THEMES[0];
  const C = theme.colors;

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

  // Primary = high contrast solid button (paper bg + ink text)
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

  // Secondary = outline that uses paper colour so it stays visible on both light & dark themes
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
                  transition: "all 0.2s",
                }}
              >
                <span
                  style={
                    {
                      width: 9,
                      height: 9,
                      borderRadius: "50%",
                      background: t.colors.bg,
                      boxShadow: `0 0 0 1px ${active ? C.ink : "rgba(0,0,0,0.25)"}`,
                    }
                  }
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

      {/* Content sections — same theme, high contrast text */}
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
                  <p style={{ ...para, opacity: 0.85, fontSize: 13 }}>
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
                  <p style={{ ...para, opacity: 0.85, fontSize: 13 }}>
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
                      .join(" · ")}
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
