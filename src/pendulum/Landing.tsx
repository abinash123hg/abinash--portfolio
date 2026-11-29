import { useEffect, useRef } from "react";
import { createPendulum } from "./engine.js";
import "./pendulum.css";

const QUESTIONS = [
  { text: "Need an AI app?", link: "https://github.com/abinash123hg" },
  { text: "Need RAG?", link: "https://github.com/abinash123hg" },
  { text: "Need an agent?", link: "https://github.com/abinash123hg" },
  { text: "Need a website?", link: "https://github.com/abinash123hg" },
  { text: "Need ML help?", link: "https://github.com/abinash123hg" },
];

export default function Landing() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!ref.current) return;
    const hero = createPendulum(ref.current, {
      questions: QUESTIONS,
      answer: "I got you.",
      answerLink: "https://github.com/abinash123hg",
      colors: { bg: "#ff6a2b", ink: "#3a1306", paper: "#fff8f1", tile: "#2a0c03", bg2: "#241008" },
      letters: "AS",
      uppercase: true,
      speed: 1,
      tileScale: 1,
      wipe: false,
    });
    return () => hero.destroy();
  }, []);

  return (
    <div style={{ background: "#ff6a2b", minHeight: "100svh", color: "#fff8f1", fontFamily: "Archivo, system-ui, sans-serif" }}>
      <header style={{ position: "absolute", inset: "0 0 auto", zIndex: 20, display: "flex", justifyContent: "space-between", alignItems: "center", padding: "28px 40px" }}>
        <a href="https://github.com/abinash123hg" style={{ color: "#fff8f1", fontWeight: 900, fontSize: 21, letterSpacing: "-0.03em", textDecoration: "none" }}>abinash <b style={{ fontWeight: 500, opacity: 0.8 }}>swain</b></a>
        <a href="https://www.linkedin.com/in/abinash-swain-" style={{ padding: "10px 18px", borderRadius: 999, background: "#3a1306", color: "#fff8f1", fontWeight: 600, fontSize: 14, textDecoration: "none" }}>Let's talk</a>
      </header>
      <section ref={ref} className="pd pd-upper" style={{ ["--pd-font" as string]: "Archivo, system-ui, sans-serif", ["--pd-track" as string]: "-0.035em" }}>
        <div className="pd-wipe" />
        <div className="pd-glow" />
        <h1 className="pd-sr" data-sr>Need an AI app? Need RAG? Need an agent? Need a website? Need ML help? I got you.</h1>
        <div className="pd-lines" aria-hidden="true">
          <p className="pd-line pd-q"><span data-q>Need an AI app?</span></p>
          <p className="pd-line pd-a"><span data-a>I got you.</span></p>
        </div>
        <a className="pd-hit" href="https://github.com/abinash123hg" aria-label="I got you." />
        <div className="pd-shadow" />
        <svg className="pd-cord" aria-hidden="true"><line /><circle r="3.4" /></svg>
        <canvas className="pd-gl" />
        <span className="pd-grab" />
        <div className="pd-foot">
          <span style={{ fontSize: 13, fontWeight: 600, letterSpacing: "0.16em", textTransform: "uppercase" }}>AI · ML · Apps</span>
          <a href="https://github.com/abinash123hg" style={{ color: "#3a1306", fontWeight: 600 }}>github.com/abinash123hg</a>
        </div>
      </section>
    </div>
  );
}
