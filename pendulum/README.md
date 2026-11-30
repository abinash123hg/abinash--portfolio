# Pendulum Hero — Abinash Swain

Personalized version of the SmartDuke **Pendulum** hero for Abinash Swain (AI/ML portfolio).

## Status

The original free prompt was truncated in the conversation (especially `src/lib/pendulum/engine.js` and several React components).  
Only the fully-provided files + your personalised data have been added here.

### What is included
- Your brand, questions, answer, colours and links
- All complete config / layout / CSS files from the prompt

### What is still missing
- Full Three.js pendulum engine
- `PendulumHero.tsx`, `Site.tsx`, `DemoTools.tsx` and related components
- `pendulum.css`

### How to finish it
1. Go to https://smartduke.studio/templates/pendulum
2. Create a free account (unlocks the full free prompt)
3. Copy the complete source
4. Replace / merge into this `pendulum/` folder
5. Or buy the $19 tested package if you want the whole site ready

## Your personalised settings (already applied)

```ts
// src/data/site.ts
brand: "abinash" / "swain"
letters: "AS"
questions: Need an AI model? / Need data insights? / Need computer vision? / Need a Streamlit app? / Need RAG / agents?
answer: "I got you."
colors: dark + orange (#0a0e17 / #ff7a1a) matching your ninja portfolio
tagline: "AI · ML · Data Analytics"
link: github.com/abinash123hg
```

## Quick start (once full code is present)

```bash
cd pendulum
npx create-next-app@latest . --ts --app --src-dir --tailwind --eslint --import-alias "@/*" --use-npm
npm install three@0.185.1
# paste the remaining files
npm run dev
```

Made for **Abinash Swain** · B.Tech CSE (AI & ML) · Data Analyst Intern @ InternPe
