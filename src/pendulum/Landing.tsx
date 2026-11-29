import { useEffect, useRef } from "react";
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
  questions: [
    { text: "Need an AI app?", link: "https://github.com/abinash123hg" },
    { text: "Need RAG?", link: "https://github.com/abinash123hg/retrieval-augmented-vision-ai-assistant" },
    { text: "Need an agent?", link: "https://github.com/abinash123hg/document-understanding-agent" },
    { text: "Need OCR?", link: "https://github.com/abinash123hg" },
    { text: "Need ML help?", link: "https://github.com/abinash123hg" },
  ],
  colors: { bg: "#ff6a2b", ink: "#3a1306", paper: "#fff8f1", tile: "#2a0c03", bg2: "#241008" },
};

export default function Landing() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!ref.current) return;
    const hero = createPendulum(ref.current, {
      questions: PROFILE.questions,
      answer: PROFILE.answer,
      answerLink: PROFILE.answerLink,
      colors: PROFILE.colors,
      letters: PROFILE.letters,
      uppercase: true,
      speed: 1,
      tileScale: 1,
      wipe: false,
    });
    return () => hero.destroy();
  }, []);

  const firstQ = PROFILE.questions[0]?.text ?? "Need a hand?";

  return (
    <div style={{ background: PROFILE.colors.bg, minHeight: "100svh", color: PROFILE.colors.paper, fontFamily: "Archivo, system-ui, sans-serif" }}>
      <header
        style={{
          position: "absolute",
          inset: "0 0 auto",
          zIndex: 20,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "clamp(18px, 3vw, 28px) clamp(20px, 4vw, 40px)",
        }}
      >
        <a
          href={PROFILE.siteHref}
          style={{
            color: PROFILE.colors.paper,
            fontWeight: 900,
            fontSize: 21,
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
              background: PROFILE.colors.tile,
              boxShadow: `inset 0 0 0 3px ${PROFILE.colors.paper}`,
            }}
          />
          <span>{PROFILE.brand}</span>
          <b style={{ fontWeight: 500, opacity: 0.8 }}>{PROFILE.brandSub}</b>
        </a>
        <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
          <a
            href={PROFILE.linkedIn}
            style={{
              padding: "10px 16px",
              borderRadius: 999,
              border: `1px solid ${PROFILE.colors.ink}`,
              color: PROFILE.colors.ink,
              fontWeight: 600,
              fontSize: 14,
              textDecoration: "none",
            }}
          >
            LinkedIn
          </a>
          <a
            href={PROFILE.ctaHref}
            style={{
              padding: "10px 18px",
              borderRadius: 999,
              background: PROFILE.colors.ink,
              color: PROFILE.colors.paper,
              fontWeight: 600,
              fontSize: 14,
              textDecoration: "none",
            }}
          >
            {PROFILE.ctaLabel}
          </a>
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
          {PROFILE.questions.map((q) => q.text).join(" ")} {PROFILE.answer} Abinash Swain, AI/ML developer, Bhubaneswar.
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
              color: PROFILE.colors.paper,
              textWrap: "balance",
            }}
          >
            {PROFILE.tagline}
          </span>
          <a href={PROFILE.siteHref} style={{ color: PROFILE.colors.ink, fontWeight: 600 }}>
            {PROFILE.siteLabel}
          </a>
        </div>
      </section>
    </div>
  );
}
