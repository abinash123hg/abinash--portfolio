import { useEffect, useRef, useState } from "react";
import { createPendulum } from "./engine.js";
import "./pendulum.css";

/** Your profile — every line is yours. */
const PROFILE = {
  brand: "abinash",
  brandSub: "swain",
  letters: "AS",
  answer: "I got you.",
  tagline: "B.Tech CSE (AI & ML) · CUTM, Bhubaneswar",
  ctaLabel: "Let's talk",
  ctaHref: "mailto:swainabinash839@gmail.com",
  siteLabel: "github.com/abinash123hg",
  siteHref: "https://github.com/abinash123hg",
  linkedIn: "https://www.linkedin.com/in/abinash-swain-a941a3330",
  answerLink: "https://github.com/abinash123hg",
};

/** Theme chips — same idea as Agency/Coffee/… but all about your work */
const THEMES = [
  {
    id: "ai",
    label: "AI",
    color: "#ff6a2b",
    questions: [
      { text: "Need an AI app?", link: "https://github.com/abinash123hg" },
      { text: "Need RAG?", link: "https://github.com/abinash123hg/retrieval-augmented-vision-ai-assistant" },
      { text: "Need an agent?", link: "https://github.com/abinash123hg/document-understanding-agent" },
      { text: "Need OCR?", link: "https://github.com/abinash123hg" },
      { text: "Need ML help?", link: "https://github.com/abinash123hg" },
    ],
    colors: { bg: "#ff6a2b", ink: "#3a1306", paper: "#fff8f1", tile: "#2a0c03", bg2: "#241008" },
  },
  {
    id: "rag",
    label: "RAG",
    color: "#c4a574",
    questions: [
      { text: "Need RAG?", link: "https://github.com/abinash123hg/retrieval-augmented-vision-ai-assistant" },
      { text: "Need vision AI?", link: "https://github.com/abinash123hg/retrieval-augmented-vision-ai-assistant" },
      { text: "Need retrieval?", link: "https://github.com/abinash123hg" },
      { text: "Need docs AI?", link: "https://github.com/abinash123hg/document-understanding-agent" },
    ],
    colors: { bg: "#c4a574", ink: "#2a1a0a", paper: "#fff8ef", tile: "#1a1008", bg2: "#1f140c" },
  },
  {
    id: "agents",
    label: "Agents",
    color: "#111111",
    questions: [
      { text: "Need an agent?", link: "https://github.com/abinash123hg/document-understanding-agent" },
      { text: "Need MCP?", link: "https://github.com/abinash123hg" },
      { text: "Need automation?", link: "https://github.com/abinash123hg" },
      { text: "Need pipelines?", link: "https://github.com/abinash123hg" },
    ],
    colors: { bg: "#111111", ink: "#f5f5f5", paper: "#f5f5f5", tile: "#e8e8e8", bg2: "#0a0a0a" },
  },
  {
    id: "ocr",
    label: "OCR",
    color: "#e91e8c",
    questions: [
      { text: "Need OCR?", link: "https://github.com/abinash123hg" },
      { text: "Need document AI?", link: "https://github.com/abinash123hg/document-understanding-agent" },
      { text: "Need parsing?", link: "https://github.com/abinash123hg" },
    ],
    colors: { bg: "#e91e8c", ink: "#2a0618", paper: "#fff5fa", tile: "#1a0410", bg2: "#1f0814" },
  },
  {
    id: "ml",
    label: "ML",
    color: "#7cfc00",
    questions: [
      { text: "Need ML help?", link: "https://github.com/abinash123hg" },
      { text: "Need models?", link: "https://github.com/abinash123hg" },
      { text: "Need analytics?", link: "https://github.com/abinash123hg" },
    ],
    colors: { bg: "#7cfc00", ink: "#0a1a00", paper: "#f4fff0", tile: "#061200", bg2: "#0a1404" },
  },
  {
    id: "apps",
    label: "Apps",
    color: "#f5d0a0",
    questions: [
      { text: "Need a website?", link: "https://github.com/abinash123hg" },
      { text: "Need an app?", link: "https://github.com/abinash123hg" },
      { text: "Need a portfolio?", link: "https://github.com/abinash123hg" },
    ],
    colors: { bg: "#f5d0a0", ink: "#3a2208", paper: "#fffaf2", tile: "#2a1806", bg2: "#2a1c0c" },
  },
  {
    id: "skills",
    label: "Skills",
    color: "#2b6cff",
    questions: [
      { text: "Need Python?", link: "https://github.com/abinash123hg" },
      { text: "Need PyTorch?", link: "https://github.com/abinash123hg" },
      { text: "Need Streamlit?", link: "https://github.com/abinash123hg" },
    ],
    colors: { bg: "#2b6cff", ink: "#06122a", paper: "#f0f5ff", tile: "#040c1a", bg2: "#081428" },
  },
  {
    id: "contact",
    label: "Talk",
    color: "#ffb800",
    questions: [
      { text: "Need to talk?", link: "mailto:swainabinash839@gmail.com" },
      { text: "Need a collab?", link: "https://www.linkedin.com/in/abinash-swain-a941a3330" },
      { text: "Need a hire?", link: "mailto:swainabinash839@gmail.com" },
    ],
    colors: { bg: "#ffb800", ink: "#2a1a00", paper: "#fffbeb", tile: "#1a1000", bg2: "#1f1604" },
  },
] as const;

type ThemeId = (typeof THEMES)[number]["id"];

type Props = {
  onEnterPortfolio?: () => void;
};

export default function Landing({ onEnterPortfolio }: Props) {
  const ref = useRef<HTMLElement>(null);
  const heroRef = useRef<ReturnType<typeof createPendulum> | null>(null);
  const [themeId, setThemeId] = useState<ThemeId>("ai");
  const theme = THEMES.find((t) => t.id === themeId) ?? THEMES[0];

  useEffect(() => {
    if (!ref.current) return;
    const hero = createPendulum(ref.current, {
      questions: theme.questions,
      answer: PROFILE.answer,
      answerLink: PROFILE.answerLink,
      colors: theme.colors,
      letters: PROFILE.letters,
      uppercase: true,
      speed: 1,
      tileScale: 1,
      wipe: false,
    });
    heroRef.current = hero;
    return () => {
      hero.destroy();
      heroRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    heroRef.current?.update({
      questions: theme.questions,
      colors: theme.colors,
      answer: PROFILE.answer,
      answerLink: PROFILE.answerLink,
      letters: PROFILE.letters,
    });
  }, [theme]);

  const firstQ = theme.questions[0]?.text ?? "Need a hand?";
  const c = theme.colors;

  return (
    <div style={{ background: c.bg, minHeight: "100svh", color: c.paper, fontFamily: "Archivo, system-ui, sans-serif" }}>
      <header
        style={{
          position: "absolute",
          inset: "0 0 auto",
          zIndex: 20,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 12,
          padding: "clamp(14px, 2.5vw, 24px) clamp(14px, 3vw, 32px)",
          flexWrap: "wrap",
        }}
      >
        <a
          href={PROFILE.siteHref}
          style={{
            color: c.paper,
            fontWeight: 900,
            fontSize: 20,
            letterSpacing: "-0.03em",
            textDecoration: "none",
            display: "inline-flex",
            alignItems: "center",
            gap: 9,
          }}
        >
          <span
            aria-hidden="true"
            style={{
              width: 16,
              height: 16,
              borderRadius: 5,
              background: c.tile,
              boxShadow: `inset 0 0 0 3px ${c.paper}`,
            }}
          />
          <span>{PROFILE.brand}</span>
          <b style={{ fontWeight: 500, opacity: 0.85 }}>{PROFILE.brandSub}</b>
        </a>

        {/* Try it for — your themes, not Agency/Coffee */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 6,
            flexWrap: "wrap",
            padding: "6px 10px",
            borderRadius: 999,
            background: "rgba(0,0,0,0.28)",
            backdropFilter: "blur(10px)",
            maxWidth: "100%",
          }}
        >
          <span style={{ fontSize: 12, opacity: 0.85, padding: "0 4px", whiteSpace: "nowrap" }}>Try it for</span>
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
                  padding: active ? "6px 12px" : "6px 10px",
                  borderRadius: 999,
                  fontSize: 13,
                  fontWeight: 600,
                  background: active ? c.paper : "transparent",
                  color: active ? c.ink : c.paper,
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                }}
              >
                <span
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: "50%",
                    background: t.color,
                    boxShadow: active ? `0 0 0 2px ${c.ink}` : undefined,
                  }}
                />
                {t.label}
              </button>
            );
          })}
        </div>

        <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
          <a
            href={PROFILE.linkedIn}
            style={{
              padding: "10px 14px",
              borderRadius: 999,
              border: `1px solid ${c.ink}`,
              color: c.ink,
              fontWeight: 600,
              fontSize: 13,
              textDecoration: "none",
            }}
          >
            LinkedIn
          </a>
          <a
            href={PROFILE.ctaHref}
            style={{
              padding: "10px 16px",
              borderRadius: 999,
              background: c.ink,
              color: c.paper,
              fontWeight: 600,
              fontSize: 13,
              textDecoration: "none",
            }}
          >
            {PROFILE.ctaLabel}
          </a>
          <button
            type="button"
            onClick={() => onEnterPortfolio?.()}
            style={{
              padding: "10px 18px",
              borderRadius: 999,
              background: c.paper,
              color: c.ink,
              fontWeight: 700,
              fontSize: 13,
              border: "none",
              cursor: "pointer",
              boxShadow: "0 8px 24px rgba(0,0,0,0.18)",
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
          } as React.CSSProperties
        }
      >
        <div className="pd-wipe" />
        <div className="pd-glow" />
        <h1 className="pd-sr" data-sr>
          {theme.questions.map((q) => q.text).join(" ")} {PROFILE.answer} Abinash Swain, AI/ML developer, Bhubaneswar.
        </h1>
        <div className="pd-lines" aria-hidden="true">
          <p className="pd-line pd-q">
            <span data-q>{firstQ}</span>
          </p>
          <p className="pd-line pd-a">
            <span data-a>{PROFILE.answer}</span>
          </p>
        </div>
        <a className="pd-hit" href={PROFILE.answerLink} aria-label={PROFILE.answer} />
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
              fontSize: 13,
              fontWeight: 600,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: c.paper,
            }}
          >
            {PROFILE.tagline}
          </span>
          <a href={PROFILE.siteHref} style={{ color: c.ink, fontWeight: 600 }}>
            {PROFILE.siteLabel}
          </a>
          <button
            type="button"
            onClick={() => onEnterPortfolio?.()}
            style={{
              marginTop: 8,
              padding: "12px 22px",
              borderRadius: 999,
              background: c.paper,
              color: c.ink,
              fontWeight: 700,
              fontSize: 14,
              border: "none",
              cursor: "pointer",
              boxShadow: "0 10px 28px rgba(0,0,0,0.2)",
            }}
          >
            Enter Portfolio →
          </button>
        </div>
      </section>
    </div>
  );
}
