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

const COLORS = {
  bg: "#ff6a2b",
  ink: "#3a1306",
  paper: "#fff8f1",
  tile: "#2a0c03",
  bg2: "#241008",
};

type Props = { onEnterPortfolio?: () => void };

export default function Landing({ onEnterPortfolio }: Props) {
  const ref = useRef<HTMLElement>(null);
  const heroRef = useRef<ReturnType<typeof createPendulum> | null>(null);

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
  }, []);

  const C = COLORS;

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
      <header
        style={{
          position: "absolute",
          inset: "0 0 auto",
          zIndex: 20,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "clamp(18px, 3vw, 34px) clamp(20px, 4vw, 56px)",
        }}
      >
        <a
          href="#"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 9,
            whiteSpace: "nowrap",
            fontWeight: 900,
            fontSize: 21,
            letterSpacing: "-0.03em",
            color: C.paper,
            textDecoration: "none",
          }}
        >
          <span
            style={{
              width: 16,
              height: 16,
              borderRadius: 5,
              background: C.tile,
              boxShadow: `inset 0 0 0 3px ${C.paper}`,
            }}
          />
          <span>abinash</span>
          <b style={{ fontWeight: 500, opacity: 0.8 }}>swain</b>
        </a>
        <button
          type="button"
          onClick={() => onEnterPortfolio?.()}
          style={{
            padding: "10px 18px",
            borderRadius: 999,
            background: C.ink,
            color: C.paper,
            fontWeight: 600,
            fontSize: 14,
            border: "none",
            cursor: "pointer",
          }}
        >
          Enter Portfolio
        </button>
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
          <span
            style={{
              fontSize: 13,
              fontWeight: 600,
              letterSpacing: "0.16em",
              textTransform: "uppercase",
              color: C.paper,
            }}
          >
            AI · ML · Data Analytics
          </span>
          <a
            href={P.github}
            style={{
              color: C.ink,
              fontSize: 14,
              fontWeight: 600,
              letterSpacing: "0.04em",
              textDecoration: "none",
            }}
          >
            github.com/abinash123hg
          </a>
        </div>
      </section>
    </div>
  );
}
