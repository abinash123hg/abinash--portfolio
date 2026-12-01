"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { Moon, Sun } from "lucide-react";
import { createPendulum } from "./engine.js";
import "./pendulum.css";
import { PORTFOLIO_DATA } from "../data/portfolio";
import { PendulumThemeContext } from "./PendulumThemeContext";

const P = PORTFOLIO_DATA.personal;

type FontKey = "archivo" | "anton" | "bricolage" | "unbounded" | "syne" | "serif";
type Colors = { bg: string; ink: string; paper: string; tile: string; bg2: string };
type Question = { text: string; link: string };
type PendulumSite = {
  brand: string;
  brandSub: string;
  cta: { label: string; href: string };
  tagline: string;
  link: { label: string; href: string };
  questions: Question[];
  answer: string;
  answerLink: string;
  colors: Colors;
  wipe: boolean;
  font: FontKey;
  uppercase: boolean;
  letters: string;
  logo: string;
  speed: number;
  tileScale: number;
};

const FONTS: Record<FontKey, { name: string; css: string; track: string }> = {
  archivo: { name: "Archivo Black", css: '"Archivo Black", "Arial Black", Arial, sans-serif', track: "-0.035em" },
  anton: { name: "Anton", css: "Impact, Haettenschweiler, sans-serif", track: "0.01em" },
  bricolage: { name: "Bricolage", css: '"Bricolage Grotesque", "Trebuchet MS", Arial, sans-serif', track: "-0.02em" },
  unbounded: { name: "Unbounded", css: '"Unbounded", "Arial Black", Arial, sans-serif', track: "-0.015em" },
  syne: { name: "Syne", css: '"Syne", "Trebuchet MS", Arial, sans-serif', track: "-0.01em" },
  serif: { name: "DM Serif", css: '"DM Serif Display", Georgia, "Times New Roman", serif', track: "0em" },
};

const PRESETS: Colors[] = [
  { bg: "#ff6a2b", ink: "#3a1306", paper: "#fff8f1", tile: "#2a0c03", bg2: "#241008" },
  { bg: "#7fbf3f", ink: "#173a0c", paper: "#f6ffe9", tile: "#123007", bg2: "#123007" },
  { bg: "#2f5bff", ink: "#0b1b5c", paper: "#f2f5ff", tile: "#0d1640", bg2: "#ffd23f" },
  { bg: "#111111", ink: "#4a4a4a", paper: "#f5f2ea", tile: "#e8e2d6", bg2: "#e8e2d6" },
  { bg: "#f3eee6", ink: "#c8bfb2", paper: "#1b1a18", tile: "#1b1a18", bg2: "#1b1a18" },
  { bg: "#ff4fa0", ink: "#5a0b31", paper: "#fff3f9", tile: "#3a0620", bg2: "#2b0717" },
];

const qs = (...items: string[]): Question[] => items.map((text) => ({ text, link: "#" }));

function createInitialSite(): PendulumSite {
  return {
    brand: "abinash",
    brandSub: "swain",
    cta: { label: "Enter Portfolio", href: "#portfolio" },
    questions: [
      { text: "Building practical AI?", link: "#about" },
      { text: "Exploring RAG & LLMs?", link: "#expertise" },
      { text: "Turning data into decisions?", link: "#work" },
      { text: "Making AI tools useful?", link: "#work" },
      { text: "Connecting models to tools?", link: "#expertise" },
    ],
    answer: "Let's build it.",
    answerLink: "#contact",
    tagline: "AI/ML Developer · RAG · LLMs · MCP · Data Analytics",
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
}

const DEMOS: { id: string; name: string; site: Partial<PendulumSite> }[] = [
  { id: "agency", name: "Agency", site: {} },
  {
    id: "coffee", name: "Coffee",
    site: {
      brand: "ember", brandSub: "roasters", letters: "E", answer: "Sorted.",
      questions: qs("Running low on beans?", "Need a better morning?", "New to pour-over?", "Need a coffee gift?"),
      tagline: "Roasted on Monday · At your door by Friday",
      link: { label: "emberroasters.co", href: "#" }, cta: { label: "Shop coffee", href: "#" },
      colors: { bg: "#f1e4d3", ink: "#c49a72", paper: "#2a1a10", tile: "#2a1a10", bg2: "#2a1a10" },
      wipe: false, font: "anton",
    },
  },
  {
    id: "fashion", name: "Fashion",
    site: {
      brand: "maison", brandSub: "lune", letters: "ML", answer: "We got you.",
      questions: qs("Nothing to wear?", "Need a new look?", "Need it by Friday?", "Need a bigger size?"),
      tagline: "New in every Thursday · Free returns",
      link: { label: "maisonlune.com", href: "#" }, cta: { label: "Shop new in", href: "#" },
      colors: { bg: "#111111", ink: "#5a5a5a", paper: "#f5f2ea", tile: "#e8e2d6", bg2: "#e8e2d6" },
      wipe: false, font: "anton",
    },
  },
  {
    id: "gifts", name: "Gifts",
    site: {
      brand: "little", brandSub: "joy", letters: "LJ", answer: "Done.",
      questions: qs("Forgot a birthday?", "Need a gift?", "Need it wrapped?", "Need it by tomorrow?"),
      tagline: "Gift wrap · Handwritten cards · Next-day delivery",
      link: { label: "littlejoy.shop", href: "#" }, cta: { label: "Find a gift", href: "#" },
      colors: { bg: "#ff4fa0", ink: "#5a0b31", paper: "#fff3f9", tile: "#3a0620", bg2: "#2b0717" },
      wipe: false, font: "bricolage",
    },
  },
  {
    id: "fitness", name: "Fitness",
    site: {
      brand: "pulse", brandSub: "gym", letters: "P", answer: "We got you.",
      questions: qs("Need a plan?", "Need motivation?", "Short on time?", "New to lifting?"),
      tagline: "Coaching · Classes · Open 5am to midnight",
      link: { label: "pulsegym.fit", href: "#" }, cta: { label: "Start a free week", href: "#" },
      colors: { bg: "#c6ff3d", ink: "#4a6300", paper: "#0f1400", tile: "#0f1400", bg2: "#0f1400" },
      wipe: true, font: "unbounded",
    },
  },
  {
    id: "bakery", name: "Bakery",
    site: {
      brand: "crumb", brandSub: "& co", letters: "C", answer: "On it.",
      questions: qs("Need a birthday cake?", "Craving sourdough?", "Need it gluten-free?", "50 cookies by Friday?"),
      tagline: "Baked at 4am · Collect or delivered",
      link: { label: "crumbandco.com", href: "#" }, cta: { label: "Order now", href: "#" },
      colors: { bg: "#ffd8a8", ink: "#c0752a", paper: "#4a2508", tile: "#4a2508", bg2: "#4a2508" },
      wipe: false, font: "serif",
    },
  },
  {
    id: "software", name: "Software",
    site: {
      brand: "stackly", brandSub: "", letters: "S", answer: "Try Stackly.",
      questions: qs("Drowning in tabs?", "Need fewer meetings?", "Need faster invoices?", "Need it to just work?"),
      tagline: "One workspace for small teams · Free for 14 days",
      link: { label: "stackly.app", href: "#" }, cta: { label: "Start free", href: "#" },
      colors: { bg: "#2f5bff", ink: "#0b1b5c", paper: "#f2f5ff", tile: "#0d1640", bg2: "#ffd23f" },
      wipe: true, font: "archivo",
    },
  },
  {
    id: "pets", name: "Pets",
    site: {
      brand: "good boy", brandSub: "supply", letters: "GB", answer: "Fetched.",
      questions: qs("Puppy chewing everything?", "Need treats?", "Need a bigger bed?", "New puppy at home?"),
      tagline: "Treats · Toys · Beds · Vet-approved",
      link: { label: "goodboysupply.co", href: "#" }, cta: { label: "Shop for your dog", href: "#" },
      colors: { bg: "#ffcc4d", ink: "#9a6a00", paper: "#2b1d00", tile: "#2b1d00", bg2: "#2b1d00" },
      wipe: false, font: "bricolage",
    },
  },
];

type Props = { children?: ReactNode };

export default function Landing({ children }: Props) {
  const ref = useRef<HTMLElement>(null);
  const heroRef = useRef<ReturnType<typeof createPendulum> | null>(null);
  const [site, setSite] = useState<PendulumSite>(createInitialSite);
  const [selectedDemo, setSelectedDemo] = useState("agency");
  const [customiseOpen, setCustomiseOpen] = useState(false);
  const [isDay, setIsDay] = useState(false);

  const toggleTheme = () => {
    const nextIsDay = !isDay;
    setIsDay(nextIsDay);
    setSite((current) => ({
      ...current,
      colors: nextIsDay
        ? { bg: "#f3eee6", ink: "#c8bfb2", paper: "#1b1a18", tile: "#1b1a18", bg2: "#1b1a18" }
        : createInitialSite().colors,
    }));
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
    // The engine is created once; the following effect streams edits into it.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    heroRef.current?.update(heroOptions);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [site]);

  const applyDemo = (id: string) => {
    const demo = DEMOS.find((item) => item.id === id) ?? DEMOS[0];
    const base = createInitialSite();
    setSite({
      ...base,
      ...demo.site,
      colors: { ...base.colors, ...(demo.site.colors || {}) },
      logo: "",
    });
    setSelectedDemo(demo.id);
  };

  const setColor = (key: keyof Colors, value: string) => {
    setSite((current) => ({ ...current, colors: { ...current.colors, [key]: value } }));
  };

  const uploadLogo = (file?: File) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setSite((current) => ({ ...current, logo: String(reader.result || "") }));
    reader.readAsDataURL(file);
  };

  const headerVars = {
    "--pd-page-bg": site.colors.bg,
    "--pd-page-ink": site.colors.ink,
    "--pd-page-paper": site.colors.paper,
    "--pd-page-tile": site.colors.tile,
  } as CSSProperties;

  return (
    <PendulumThemeContext.Provider value={{ isDay, toggleTheme }}>
    <div className="pendulum-page portfolio-landing-page" style={headerVars}>
      <header className="pd-top">
        <a className="pd-mark" href="#" aria-label={site.brand + " " + site.brandSub}>
          <span className="pd-mark-dot" aria-hidden="true" />
          <span>{site.brand}</span>
          {site.brandSub ? <b>{site.brandSub}</b> : null}
        </a>
        <button className="pd-theme-toggle" type="button" onClick={toggleTheme} aria-pressed={isDay}>
          {isDay ? <Moon size={16} aria-hidden="true" /> : <Sun size={16} aria-hidden="true" />}
          <span>{isDay ? "Day" : "Night"}</span>
        </button>
        <a className="pd-enter" href="#about">
          {site.cta.label}
        </a>
      </header>

      <nav className="demos" aria-label="Try it for">
        <span>Try it for</span>
        <div className="demos-list">
          {DEMOS.map((demo) => {
            const chip = demo.site.colors?.bg || PRESETS[0].bg;
            return (
              <button
                key={demo.id}
                type="button"
                aria-pressed={selectedDemo === demo.id}
                onClick={() => applyDemo(demo.id)}
                style={{ "--chip": chip } as CSSProperties}
              >
                {demo.name}
              </button>
            );
          })}
        </div>
      </nav>

      <section
        ref={ref}
        className={`pd ${site.uppercase ? "pd-upper" : "pd-no-upper"}`}
        style={{
          "--pd-font": FONTS[site.font].css,
          "--pd-track": FONTS[site.font].track,
        } as CSSProperties}
      >
        <div className="pd-wipe" aria-hidden="true" />
        <div className="pd-glow" aria-hidden="true" />
        <h1 className="pd-sr" data-sr>
          {site.questions.map((question) => question.text).join(" ")} {site.answer}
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
          <a className="pd-site-link" href={site.link.href} target={site.link.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
            {site.link.label}
          </a>
        </div>
      </section>

      <button
        className="edit-toggle"
        type="button"
        aria-expanded={customiseOpen}
        onClick={() => setCustomiseOpen((open) => !open)}
      >
        <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 4h7M12 4h2M2 12h3M8 12h6" /><circle cx="10.5" cy="4" r="1.6" /><circle cx="6.5" cy="12" r="1.6" /></svg>
        Customise
      </button>

      {customiseOpen ? (
        <aside className="edit" aria-label="Customise">
          <header>
            <b>Customise</b>
            <button type="button" aria-label="Close" onClick={() => setCustomiseOpen(false)}>×</button>
          </header>
          <div className="edit-body">
            <fieldset>
              <legend>Brand</legend>
              <label>Name <input value={site.brand} maxLength={24} onChange={(event) => setSite((s) => ({ ...s, brand: event.target.value }))} /></label>
              <label>Second word <input value={site.brandSub} maxLength={24} onChange={(event) => setSite((s) => ({ ...s, brandSub: event.target.value }))} /></label>
              <label>Logo on the tile
                <span className="logo-row">
                  <input value={site.letters} maxLength={3} placeholder="Letters" aria-label="Letters on the tile" onChange={(event) => setSite((s) => ({ ...s, letters: event.target.value, logo: "" }))} />
                  <label className="upload">Upload<input type="file" accept="image/*" hidden onChange={(event) => uploadLogo(event.target.files?.[0])} /></label>
                  <button type="button" className="mini" onClick={() => setSite((s) => ({ ...s, logo: "", letters: "" }))}>Default mark</button>
                </span>
              </label>
            </fieldset>

            <fieldset>
              <legend>Words</legend>
              <label>Answer <input value={site.answer} maxLength={32} onChange={(event) => setSite((s) => ({ ...s, answer: event.target.value }))} /></label>
              <label>Questions <small>one per line</small>
                <textarea rows={5} value={site.questions.map((question) => question.text).join("\n")} onChange={(event) => setSite((s) => ({ ...s, questions: event.target.value.split("\n").filter((line) => line.trim()).map((text) => ({ text: text.trim(), link: "#" })) }))} />
              </label>
              <label>Tagline <input value={site.tagline} maxLength={60} onChange={(event) => setSite((s) => ({ ...s, tagline: event.target.value }))} /></label>
              <label>Website <input value={site.link.label} maxLength={40} onChange={(event) => setSite((s) => ({ ...s, link: { ...s.link, label: event.target.value } }))} /></label>
              <label>Button <input value={site.cta.label} maxLength={24} onChange={(event) => setSite((s) => ({ ...s, cta: { ...s.cta, label: event.target.value } }))} /></label>
            </fieldset>

            <fieldset>
              <legend>Look</legend>
              <div className="swatches" aria-label="Colour presets">
                {PRESETS.map((preset, index) => {
                  const active = JSON.stringify(site.colors) === JSON.stringify(preset);
                  return (
                    <button
                      key={index}
                      type="button"
                      title={`Use colour preset ${index + 1}`}
                      aria-label={`Colour preset ${index + 1}`}
                      aria-pressed={active}
                      onClick={() => setSite((s) => ({ ...s, colors: { ...preset } }))}
                      style={{ background: `linear-gradient(135deg, ${preset.bg} 0 55%, ${preset.ink} 55% 78%, ${preset.paper} 78%)` }}
                    />
                  );
                })}
              </div>
              {([
                ["bg", "Background"],
                ["ink", "Question text"],
                ["paper", "Answer text"],
                ["tile", "Tile"],
              ] as [keyof Colors, string][]).map(([key, label]) => (
                <label className="colour" key={key}>{label}<input type="color" value={site.colors[key]} onChange={(event) => setColor(key, event.target.value)} /></label>
              ))}
              <label className="check"><input type="checkbox" checked={site.wipe} onChange={(event) => setSite((s) => ({ ...s, wipe: event.target.checked }))} /> Colour wipe <small>the cord flips the background too</small></label>
              <label className="colour">Second colour <input type="color" value={site.colors.bg2} onChange={(event) => setColor("bg2", event.target.value)} /></label>
              <label>Font
                <select value={site.font} onChange={(event) => setSite((s) => ({ ...s, font: event.target.value as FontKey }))}>
                  {(Object.keys(FONTS) as FontKey[]).map((key) => <option key={key} value={key}>{FONTS[key].name}</option>)}
                </select>
              </label>
              <label className="check"><input type="checkbox" checked={site.uppercase} onChange={(event) => setSite((s) => ({ ...s, uppercase: event.target.checked }))} /> Uppercase headline</label>
            </fieldset>

            <fieldset>
              <legend>Motion</legend>
              <label>Swing speed <input type="range" min="0.5" max="1.8" step="0.05" value={site.speed} onChange={(event) => setSite((s) => ({ ...s, speed: Number(event.target.value) }))} /></label>
              <label>Tile size <input type="range" min="0.7" max="1.5" step="0.05" value={site.tileScale} onChange={(event) => setSite((s) => ({ ...s, tileScale: Number(event.target.value) }))} /></label>
            </fieldset>
            <button type="button" className="reset" onClick={() => applyDemo(selectedDemo)}>Reset to default</button>
          </div>
        </aside>
      ) : null}
      {children}
    </div>
    </PendulumThemeContext.Provider>
  );
}
