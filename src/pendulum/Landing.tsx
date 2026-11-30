"use client";
import { useEffect, useRef, useState } from "react";
import { createPendulum } from "./engine.js";
import "./pendulum.css";
import { PORTFOLIO_DATA } from "../data/portfolio";

const P = PORTFOLIO_DATA.personal;

const QUESTIONS = [
  { text: "Abinash Swain", link: "" },
  { text: "AI / ML developer", link: "" },
  { text: "RAG · Agents · MCP", link: "" },
  { text: "CUTM · CGPA 8.32", link: "" },
  { text: "Bhubaneswar", link: "" },
  { text: "Open to roles", link: "" },
];

const PRESETS = {
  ember: {
    name: "Ember",
    mode: "night",
    colors: { bg: "#ff6a2b", ink: "#3a1306", paper: "#fff8f1", tile: "#2a0c03", bg2: "#241008" },
  },
  midnight: {
    name: "Midnight",
    mode: "night",
    colors: { bg: "#111820", ink: "#d7e0e7", paper: "#f6f4ee", tile: "#101820", bg2: "#26313b" },
  },
  lagoon: {
    name: "Lagoon",
    mode: "night",
    colors: { bg: "#1e6670", ink: "#08272c", paper: "#f1ffff", tile: "#082d35", bg2: "#0b3942" },
  },
  porcelain: {
    name: "Porcelain",
    mode: "day",
    colors: { bg: "#eee7dc", ink: "#45382e", paper: "#211b17", tile: "#28211b", bg2: "#d5c6b4" },
  },
} as const;

type PresetKey = keyof typeof PRESETS;
const FONTS = {
  archivo: { label: "Archivo", css: "Archivo, system-ui, sans-serif" },
  editorial: { label: "Editorial", css: "Georgia, 'Times New Roman', serif" },
  modern: { label: "Modern", css: "Arial, Helvetica, sans-serif" },
} as const;
type FontKey = keyof typeof FONTS;

type Props = { onEnterPortfolio?: () => void };

export default function Landing({ onEnterPortfolio }: Props) {
  const ref = useRef<HTMLElement>(null);
  const heroRef = useRef<ReturnType<typeof createPendulum> | null>(null);
  const [preset, setPreset] = useState<PresetKey>("ember");
  const [font, setFont] = useState<FontKey>("archivo");
  const [speed, setSpeed] = useState(1);
  const [customizerOpen, setCustomizerOpen] = useState(false);

  const selected = PRESETS[preset];
  const C = selected.colors;
  const fontCss = FONTS[font].css;

  useEffect(() => {
    if (!ref.current) return;
    const hero = createPendulum(ref.current, {
      questions: QUESTIONS,
      answer: "I build AI",
      answerLink: "",
      colors: C,
      letters: "AS",
      uppercase: true,
      speed,
      tileScale: 1,
      wipe: false,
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
    // The engine is created once; live changes are sent by the effect below.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    ref.current?.style.setProperty("--pd-font", fontCss);
    heroRef.current?.update({ colors: C, speed });
  }, [C, fontCss, speed]);

  return (
    <div
      className={selected.mode === "day" ? "pd-page portfolio-landing--day" : "pd-page portfolio-landing--night"}
      data-mode={selected.mode}
      style={{
        background: C.bg,
        minHeight: "100svh",
        color: C.paper,
        fontFamily: fontCss,
        overflowX: "hidden",
      }}
    >
      <header className="pd-top">
        <a className="pd-brand" href="#" aria-label="Abinash Swain home">
          <span className="pd-brand-mark" aria-hidden="true" />
          <span>abinash</span>
          <b>swain</b>
        </a>
        <div className="pd-actions">
          <button
            type="button"
            className="pd-tune"
            onClick={() => setCustomizerOpen((open) => !open)}
            aria-expanded={customizerOpen}
            aria-controls="pd-customizer"
          >
            <span aria-hidden="true">☷</span>
            {customizerOpen ? "Close" : "Customize"}
          </button>
          <button type="button" className="pd-enter" onClick={() => onEnterPortfolio?.()}>
            Enter Portfolio <span aria-hidden="true">↗</span>
          </button>
        </div>
      </header>

      <section
        ref={ref}
        className="pd pd-upper"
        style={
          {
            "--pd-font": fontCss,
            "--pd-track": "-0.035em",
          } as React.CSSProperties
        }
      >
        <div className="pd-wipe" />
        <div className="pd-glow" />
        <h1 className="pd-sr" data-sr>
          {P.name} — {P.role} — {P.location}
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
          <span className="pd-foot-label">AI · ML · DATA ANALYTICS</span>
          <a href={P.github}>github.com/abinash123hg <span aria-hidden="true">↗</span></a>
        </div>
      </section>

      {customizerOpen ? (
        <aside className="pd-customizer" id="pd-customizer" aria-label="Pendulum customizer">
          <div className="pd-customizer-head">
            <div>
              <span className="pd-kicker">LIVE SETTINGS</span>
              <h2>Make it yours.</h2>
            </div>
            <button type="button" className="pd-close" onClick={() => setCustomizerOpen(false)} aria-label="Close customizer">×</button>
          </div>

          <div className="pd-setting">
            <span className="pd-setting-label">Appearance</span>
            <div className="pd-presets">
              {(Object.keys(PRESETS) as PresetKey[]).map((key) => {
                const item = PRESETS[key];
                return (
                  <button
                    type="button"
                    key={key}
                    className={preset === key ? "pd-preset is-active" : "pd-preset"}
                    onClick={() => setPreset(key)}
                    aria-pressed={preset === key}
                  >
                    <span
                      className="pd-swatch"
                      style={{ background: `linear-gradient(135deg, ${item.colors.bg} 0 54%, ${item.colors.ink} 54% 76%, ${item.colors.paper} 76%)` }}
                    />
                    {item.name}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="pd-setting">
            <span className="pd-setting-label">Typography</span>
            <div className="pd-fonts">
              {(Object.keys(FONTS) as FontKey[]).map((key) => (
                <button
                  type="button"
                  key={key}
                  className={font === key ? "pd-font-choice is-active" : "pd-font-choice"}
                  onClick={() => setFont(key)}
                  aria-pressed={font === key}
                >
                  {FONTS[key].label}
                </button>
              ))}
            </div>
          </div>

          <div className="pd-setting">
            <label className="pd-speed-label" htmlFor="pd-speed">
              <span className="pd-setting-label">Swing pace</span>
              <output>{speed.toFixed(2)}×</output>
            </label>
            <input
              id="pd-speed"
              className="pd-speed"
              type="range"
              min="0.6"
              max="1.5"
              step="0.05"
              value={speed}
              onChange={(event) => setSpeed(Number(event.target.value))}
            />
          </div>
          <p className="pd-customizer-note">Cord length, tile size and swing geometry stay consistent across every look.</p>
          <button
            type="button"
            className="pd-reset"
            onClick={() => { setPreset("ember"); setFont("archivo"); setSpeed(1); }}
          >
            Reset appearance
          </button>
        </aside>
      ) : null}
    </div>
  );
}
