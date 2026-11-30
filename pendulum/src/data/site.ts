import type { PendulumOptions } from "@/lib/pendulum/engine";
import type { FontKey } from "@/data/fonts";

/**
 * Your hero. Change the words, links and colours here; everything on the page follows.
 *
 * questions: each one can link somewhere while it's showing (a page, a product, a booking form).
 *            Keep them short: two to four words fit best.
 * answer:    what the cord turns every question into. answerLink is where the headline goes then.
 * colors:    bg = the page, ink = the question, paper = the answer, tile = the tile,
 *            bg2 = the second background the cord reveals when wipe is true.
 * letters / logo: the tile shows your logo (a square PNG or SVG with a see-through background,
 *            put it in public/) or up to three letters. With neither, a simple orbit mark.
 */
export type Site = PendulumOptions & {
  title: string;
  description: string;
  brand: string;
  brandSub: string;
  cta: { label: string; href: string };
  tagline: string;
  link: { label: string; href: string };
  font: FontKey;
};

export const SITE: Site = {
  title: "Abinash Swain — AI & ML",
  description: "3rd-year B.Tech CSE (AI & ML) · Data Analyst Intern · Building practical AI, ML and data solutions.",

  brand: "abinash",
  brandSub: "swain",
  cta: { label: "Let's talk", href: "#contact" },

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
