# Storytelling Portfolio

A cinematic, scroll-driven storytelling portfolio for a software developer. Built with Next.js (App Router), Tailwind CSS, shadcn/ui, and GSAP + ScrollTrigger.

## Structure

- **Hero** — Bold headline, subtext, CTAs, subtle parallax background
- **Origin** — Narrative “how I started” with staggered scroll reveals
- **Skills** — Tools presented as journey items with fade-in + slide
- **Projects** — Quests (Problem → Solution → Result) with shadcn cards
- **Proof** — Count-up stats and testimonials
- **CTA** — “Let’s build the next chapter” + contact

## Tech Stack

- Next.js 14 (App Router)
- Tailwind CSS
- shadcn/ui (Button, Card)
- GSAP + ScrollTrigger
- TypeScript

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
npm start
```

## Customize

- **Content**: Edit copy in each section component under `src/components/sections/`.
- **Theme**: Colors and fonts are in `src/app/globals.css` and `src/app/layout.tsx`.
- **Animations**: GSAP and ScrollTrigger are used in each section; tweak triggers and durations in the respective `useEffect` blocks.
