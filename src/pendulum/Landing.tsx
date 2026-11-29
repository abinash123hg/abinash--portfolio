import { useEffect, useMemo, useRef, useState } from "react";
import { createPendulum } from "./engine.js";
import "./pendulum.css";
import { PORTFOLIO_DATA } from "../data/portfolio";

const P = PORTFOLIO_DATA.personal;

type Theme = {
  id: string;
  label: string;
  color: string;
  answer: string;
  questions: { text: string; link: string }[];
  colors: { bg: string; ink: string; paper: string; tile: string; bg2: string };
  detailTitle: string;
  paragraphs: string[];
  bullets?: string[];
};

const MAIL = `mailto:${P.email}`;
const LINKEDIN = P.linkedin;
const GITHUB = P.github;

/** No links on swing questions — touch only moves the tile, never navigates. */
const q = (text: string) => ({ text, link: "" });

const THEMES: Theme[] = [
  {
    id: "about",
    label: "About",
    color: "#ff6a2b",
    answer: "Abinash Swain",
    detailTitle: "About",
    paragraphs: [
      P.bio,
      P.positioning,
      `${P.degree} · ${P.college} · CGPA ${P.cgpa}`,
      `${P.location} · ${P.status}`,
    ],
    bullets: P.primaryAreas,
    questions: [
      q("Who is Abinash?"),
      q("AI / ML developer"),
      q("Open to roles"),
      q("Bhubaneswar"),
    ],
    colors: { bg: "#ff6a2b", ink: "#3a1306", paper: "#fff8f1", tile: "#2a0c03", bg2: "#241008" },
  },
  {
    id: "projects",
    label: "Projects",
    color: "#2b6cff",
    answer: "My work",
    detailTitle: "Projects",
    paragraphs: PORTFOLIO_DATA.projects.map(
      (p) => `${p.title}. ${p.tagline}${p.results ? " " + p.results : ""}`
    ),
    bullets: PORTFOLIO_DATA.projects.map((p) => p.title),
    questions: PORTFOLIO_DATA.projects.slice(0, 5).map((p) =>
      q(p.title.length > 28 ? p.title.slice(0, 26) + "…" : p.title)
    ),
    colors: { bg: "#2b6cff", ink: "#06122a", paper: "#f0f5ff", tile: "#040c1a", bg2: "#081428" },
  },
  {
    id: "certs",
    label: "Certs",
    color: "#e91e8c",
    answer: "Certified",
    detailTitle: "Certifications",
    paragraphs: PORTFOLIO_DATA.certifications.map(
      (c) => `${c.title} — ${c.issuer} (${c.date}). ${c.description}`
    ),
    bullets: PORTFOLIO_DATA.certifications.map((c) => c.issuer),
    questions: PORTFOLIO_DATA.certifications.slice(0, 6).map((c) =>
      q(c.issuer.length > 24 ? c.issuer.slice(0, 22) + "…" : c.issuer)
    ),
    colors: { bg: "#e91e8c", ink: "#2a0618", paper: "#fff5fa", tile: "#1a0410", bg2: "#1f0814" },
  },
  {
    id: "experience",
    label: "Experience",
    color: "#7cfc00",
    answer: "On the job",
    detailTitle: "Experience",
    paragraphs: PORTFOLIO_DATA.experience.map(
      (e) =>
        `${e.role} @ ${e.company} · ${e.period} · ${e.location}. ${e.responsibilities.slice(0, 3).join(" ")}`
    ),
    bullets: PORTFOLIO_DATA.experience.flatMap((e) => e.skills).slice(0, 12),
    questions: PORTFOLIO_DATA.experience.flatMap((e) => [
      q(e.company),
      q(e.role.length > 28 ? e.role.slice(0, 26) + "…" : e.role),
    ]).slice(0, 6),
    colors: { bg: "#7cfc00", ink: "#0a1a00", paper: "#f4fff0", tile: "#061200", bg2: "#0a1404" },
  },
  {
    id: "skills",
    label: "Skills",
    color: "#111111",
    answer: "My stack",
    detailTitle: "Skills",
    paragraphs: PORTFOLIO_DATA.skillsCategorized.map(
      (cat) =>
        `${cat.category}: ${cat.skills.map((s) => ("name" in s ? s.name : String(s))).join(", ")}.`
    ),
    bullets: PORTFOLIO_DATA.skillsCategorized.flatMap((cat) =>
      cat.skills.slice(0, 4).map((s) => ("name" in s ? s.name : String(s)))
    ),
    questions: PORTFOLIO_DATA.skillsCategorized.slice(0, 6).map((cat) =>
      q(cat.category.length > 28 ? cat.category.slice(0, 26) + "…" : cat.category)
    ),
    colors: { bg: "#111111", ink: "#f5f5f5", paper: "#f5f5f5", tile: "#e8e8e8", bg2: "#0a0a0a" },
  },
  {
    id: "education",
    label: "Education",
    color: "#c4a574",
    answer: "CUTM",
    detailTitle: "Education",
    paragraphs: PORTFOLIO_DATA.education.map((ed) =>
      [ed.degree, ed.specialization, ed.institution, ed.period, ed.cgpa ? `CGPA ${ed.cgpa}` : "", ed.focus]
        .filter(Boolean)
        .join(" · ")
    ),
    bullets: PORTFOLIO_DATA.education.map((ed) => ed.institution),
    questions: PORTFOLIO_DATA.education.map((ed) =>
      q((ed.institution.split("(")[0] || ed.degree).trim().slice(0, 28))
    ),
    colors: { bg: "#c4a574", ink: "#2a1a0a", paper: "#fff8ef", tile: "#1a1008", bg2: "#1f140c" },
  },
  {
    id: "ai",
    label: "AI",
    color: "#ffb800",
    answer: "I build AI",
    detailTitle: "AI & ML",
    paragraphs: [P.headline, P.positioning, P.primaryAreas.join(" · ")],
    bullets: P.primaryAreas,
    questions: [
      q("RAG systems"),
      q("AI agents"),
      q("MCP tools"),
      q("Neural nets"),
      q("ML pipelines"),
    ],
    colors: { bg: "#ffb800", ink: "#2a1a00", paper: "#fffbeb", tile: "#1a1000", bg2: "#1f1604" },
  },
  {
    id: "contact",
    label: "Contact",
    color: "#f5d0a0",
    answer: P.email.split("@")[0],
    detailTitle: "Contact",
    paragraphs: [
      P.email,
      P.phone,
      P.github,
      P.linkedin,
      `${P.status} · ${P.locationShort}`,
    ],
    bullets: undefined,
    questions: [q("Email"), q("Phone"), q("GitHub"), q("LinkedIn")],
    colors: { bg: "#f5d0a0", ink: "#3a2208", paper: "#fffaf2", tile: "#2a1806", bg2: "#2a1c0c" },
  },
];

type Props = {
  onEnterPortfolio?: () => void;
};

export default function Landing({ onEnterPortfolio }: Props) {
  const ref = useRef<HTMLElement>(null);
  const heroRef = useRef<ReturnType<typeof createPendulum> | null>(null);
  const [themeId, setThemeId] = useState("about");
  const theme = useMemo(() => THEMES.find((t) => t.id === themeId) ?? THEMES[0], [themeId]);

  useEffect(() => {
    if (!ref.current) return;
    const hero = createPendulum(ref.current, {
      questions: theme.questions,
      answer: theme.answer,
      answerLink: "",
      colors: theme.colors,
      letters: "AS",
      uppercase: true,
      speed: 1,
      tileScale: 1,
      wipe: false,
    });
    heroRef.current = hero;

    // Kill the invisible full-area link so touches never leave the page
    const hit = ref.current.querySelector(".pd-hit") as HTMLAnchorElement | null;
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
    heroRef.current?.update({
      questions: theme.questions,
      answer: theme.answer,
      answerLink: "",
      colors: theme.colors,
      letters: "AS",
    });
    const hit = ref.current?.querySelector(".pd-hit") as HTMLAnchorElement | null;
    if (hit) {
      hit.removeAttribute("href");
      hit.style.pointerEvents = "none";
    }
  }, [theme]);

  const firstQ = theme.questions[0]?.text ?? "About";
  const c = theme.colors;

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
          gap: 10,
          padding: "12px clamp(12px, 3vw, 28px)",
          flexWrap: "wrap",
          background: `linear-gradient(${c.bg}ee, ${c.bg}99)`,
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

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 4,
            flexWrap: "wrap",
            padding: "5px 8px",
            borderRadius: 999,
            background: "rgba(0,0,0,0.28)",
            maxWidth: "100%",
          }}
        >
          {THEMES.map((t) => {
            const active = t.id === themeId;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setThemeId(t.id)}
                style={{
                  border: "none",
                  cursor: "pointer",
                  padding: active ? "5px 10px" : "5px 8px",
                  borderRadius: 999,
                  fontSize: 12,
                  fontWeight: 600,
                  background: active ? c.paper : "transparent",
                  color: active ? c.ink : c.paper,
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 5,
                }}
              >
                <span style={{ width: 7, height: 7, borderRadius: "50%", background: t.color }} />
                {t.label}
              </button>
            );
          })}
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
            minHeight: "72svh",
            height: "72svh",
          } as React.CSSProperties
        }
      >
        <div className="pd-wipe" />
        <div className="pd-glow" />
        <h1 className="pd-sr" data-sr>
          {P.name}. {P.role}. {P.location}. {theme.questions.map((x) => x.text).join(" ")} {theme.answer}
        </h1>
        <div className="pd-lines" aria-hidden="true">
          <p className="pd-line pd-q">
            <span data-q>{firstQ}</span>
          </p>
          <p className="pd-line pd-a">
            <span data-a>{theme.answer}</span>
          </p>
        </div>
        {/* no href — drag the tile only; never navigate */}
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

      <section
        style={{
          position: "relative",
          zIndex: 10,
          padding: "28px clamp(16px, 4vw, 48px) 48px",
          background: c.bg2 || "#1a0c08",
          color: c.paper,
        }}
      >
        <div style={{ maxWidth: 820, margin: "0 auto" }}>
          <h2
            style={{
              margin: "0 0 12px",
              fontSize: 22,
              fontWeight: 900,
              letterSpacing: "-0.03em",
              color: c.paper,
            }}
          >
            {theme.detailTitle}
          </h2>
          <div style={{ display: "grid", gap: 12 }}>
            {theme.paragraphs.map((para, i) => (
              <p
                key={i}
                style={{
                  margin: 0,
                  fontSize: 15,
                  lineHeight: 1.55,
                  opacity: 0.92,
                  fontWeight: 500,
                }}
              >
                {para}
              </p>
            ))}
          </div>
          {theme.bullets && theme.bullets.length > 0 ? (
            <ul
              style={{
                margin: "18px 0 0",
                padding: 0,
                listStyle: "none",
                display: "flex",
                flexWrap: "wrap",
                gap: 8,
              }}
            >
              {theme.bullets.map((b) => (
                <li
                  key={b}
                  style={{
                    padding: "6px 12px",
                    borderRadius: 999,
                    background: "rgba(255,255,255,0.1)",
                    fontSize: 12,
                    fontWeight: 600,
                  }}
                >
                  {b}
                </li>
              ))}
            </ul>
          ) : null}

          <div style={{ marginTop: 28, display: "flex", flexWrap: "wrap", gap: 10 }}>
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
            <a
              href={GITHUB}
              style={{
                padding: "12px 18px",
                borderRadius: 999,
                border: `1px solid ${c.paper}`,
                color: c.paper,
                fontWeight: 600,
                fontSize: 14,
                textDecoration: "none",
              }}
            >
              GitHub
            </a>
            <a
              href={LINKEDIN}
              style={{
                padding: "12px 18px",
                borderRadius: 999,
                border: `1px solid ${c.paper}`,
                color: c.paper,
                fontWeight: 600,
                fontSize: 14,
                textDecoration: "none",
              }}
            >
              LinkedIn
            </a>
            <a
              href={MAIL}
              style={{
                padding: "12px 18px",
                borderRadius: 999,
                border: `1px solid ${c.paper}`,
                color: c.paper,
                fontWeight: 600,
                fontSize: 14,
                textDecoration: "none",
              }}
            >
              Email
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
