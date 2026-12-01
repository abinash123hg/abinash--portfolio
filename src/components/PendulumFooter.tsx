"use client";
import { useEffect, useRef } from "react";
import { createPendulum } from "../pendulum/engine.js";
import "../pendulum/pendulum.css";

export function PendulumFooter() {
  const ref = useRef<HTMLDivElement>(null);
  const heroRef = useRef<ReturnType<typeof createPendulum> | null>(null);

  const site = {
    brand: "abinash",
    brandSub: "swain",
    cta: { label: "Enter Portfolio", href: "#portfolio" },
    questions: [
      { text: "Need an AI model?", link: "#projects" },
      { text: "Need data insights?", link: "#projects" },
      { text: "Need computer vision?", link: "#projects" },
      { text: "Need a Streamlit app?", link: "#projects" },
      { text: "Need RAG / agents?", link: "#projects" },
    ],
    answer: "I got you.",
    answerLink: "#contact",
    tagline: "AI · ML · Data Analytics",
    link: { label: "github.com/abinash123hg", href: "https://github.com/abinash123hg" },
    colors: { bg: "#0a0e17", ink: "#ff7a1a", paper: "#f5f0e8", tile: "#1a1208", bg2: "#120c05" },
    wipe: false,
    font: "archivo",
    uppercase: true,
    letters: "AS",
    logo: "",
    speed: 1,
    tileScale: 1,
  };

  const heroOptions = {
    questions: site.questions,
    answer: site.answer,
    answerLink: site.answerLink,
    colors: site.colors,
    letters: site.letters,
    logo: site.logo,
    uppercase: site.uppercase,
    speed: site.speed,
    tileScale: site.tileScale,
    wipe: site.wipe,
  };

  useEffect(() => {
    if (!ref.current) return;
    const hero = createPendulum(ref.current, heroOptions);
    heroRef.current = hero;
    const hit = ref.current.querySelector(".pd-hit") as HTMLElement | null;
    if (hit) {
      hit.removeAttribute("href");
      hit.style.pointerEvents = "none";
      hit.setAttribute("aria-hidden", "true");
      hit.setAttribute("tabindex", "-1");
    }
    return () => {
      hero.destroy();
      heroRef.current = null;
    };
  }, []);

  useEffect(() => {
    heroRef.current?.update(heroOptions);
  }, [site]);

  const FONTS: Record<string, { css: string; track: string }> = {
    archivo: { css: '"Archivo Black", "Arial Black", Arial, sans-serif', track: "-0.035em" },
    anton: { css: "Impact, Haettenschweiler, sans-serif", track: "0.01em" },
    bricolage: { css: '"Bricolage Grotesque", "Trebuchet MS", Arial, sans-serif', track: "-0.02em" },
    unbounded: { css: '"Unbounded", "Arial Black", Arial, sans-serif', track: "-0.015em" },
    syne: { css: '"Syne", "Trebuchet MS", Arial, sans-serif', track: "-0.01em" },
    serif: { css: '"DM Serif Display", Georgia, "Times New Roman", serif', track: "0em" },
  };

  return (
    <section className="pd-footer-section" style={{ marginTop: "0" }}>
      <section
        ref={ref}
        className={`pd pd-upper${site.wipe ? " pd-wipe-on" : ""} pd-footer`}
        style={{
          "--pd-font": FONTS[site.font].css,
          "--pd-track": FONTS[site.font].track,
          height: "auto",
          minHeight: "60vh",
        } as React.CSSProperties}
      >
        <div className="pd-wipe" aria-hidden="true" />
        <div className="pd-glow" aria-hidden="true" />
        <h1 className="pd-sr" data-sr>
          {site.questions.map((q) => q.text).join(" ")} {site.answer}
        </h1>
        <div className="pd-lines" aria-hidden="true">
          <p className="pd-line pd-q"><span data-q>{site.questions[0]?.text || "Need a hand?"}</span></p>
          <p className="pd-line pd-a"><span data-a>{site.answer}</span></p>
        </div>
        <a className="pd-hit" href="#" aria-hidden="true" tabIndex={-1} />
        <div className="pd-shadow" aria-hidden="true" />
        <svg className="pd-cord" aria-hidden="true"><line /><circle r="3.4" /></svg>
        <canvas className="pd-gl" aria-hidden="true" />
        <span className="pd-grab" aria-hidden="true" />
        <div className="pd-foot">
          <span className="pd-tagline">{site.tagline}</span>
          <a className="pd-site-link" href={site.link.href} target="_blank" rel="noreferrer">
            {site.link.label}
          </a>
        </div>
      </section>
    </section>
  );
}