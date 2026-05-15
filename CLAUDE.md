# Phoenix Tech IT Solutions — Website

## Project

Custom cinematic B2B marketing website for Phoenix Tech IT Solutions. Replaces a broken WordPress template. Built with Next.js 15 + Tailwind v4 + GSAP + R3F. Deployed to Vercel. Content managed in Sanity v3.

**Core value:** The site itself is proof of quality — a first-time visitor should trust Phoenix Tech enough to inquire within 60 seconds.

See `.planning/PROJECT.md` for full context.

## GSD Workflow

This project uses Get Shit Done (GSD) for phased execution.

**Current state:** See `.planning/STATE.md`
**Roadmap:** `.planning/ROADMAP.md` (10 phases)
**Requirements:** `.planning/REQUIREMENTS.md` (33 v1 requirements)

### Workflow commands

```
/gsd-discuss-phase N    # Gather context before planning
/gsd-plan-phase N       # Create PLAN.md for a phase
/gsd-execute-phase N    # Execute all plans in a phase
/gsd-progress           # Check status, advance workflow
```

**Mode:** YOLO (auto-approve)
**Granularity:** Fine (8-12 phases)
**Parallelization:** Yes
**Research:** Yes (before each phase)
**Plan Check:** Yes
**Verifier:** Yes

## Tech Stack

- **Framework:** Next.js 15, App Router, TypeScript, React 19
- **Styling:** Tailwind CSS v4 (CSS-first `@theme` tokens)
- **Animation:** GSAP 3 + `@gsap/react` (`useGSAP`), Lenis (smooth scroll), Motion v12 (page transitions), React Three Fiber v9 (WebGL), `@lottiefiles/dotlottie-react`
- **CMS:** Sanity v3 with `next-sanity`, two datasets (production + staging)
- **Email:** Resend + React Email
- **Forms:** React Hook Form + Zod
- **Hosting:** Vercel (preview + production)
- **Fonts:** Satoshi (display, self-hosted), Inter (body, self-hosted)

## Critical Architecture Rules

1. **Three-ring model:** Server data → Server presentational → Client animation. Never mix rings.
2. **Library ownership:** GSAP = scroll/timelines. Motion = transitions/hover. Lenis = page scroll. R3F = WebGL. Lottie = icon loops. No overlap.
3. **Lenis ↔ GSAP sync:** `lenis.raf(time * 1000)` into `gsap.ticker.add`, `lagSmoothing(0)`, `autoRaf: false`. Required before any scroll animation.
4. **LCP rule:** H1 and hero CTA are static HTML at full opacity in initial paint. Never inside WebGL canvas, never `opacity: 0` at load.
5. **`prefers-reduced-motion`:** Single `useReducedMotion()` hook is the only source of truth. Every animation primitive checks it.

## Build Order (Strict)

Phases must execute in order 1 → 10. Each phase is a dependency gate for the next.

```
1  Foundation & Brand System   → Next.js 15, Tailwind v4, brand, fonts, Vercel
2  Sanity CMS Layer            → Schemas, datasets, draft mode, revalidation
3  Animation Infrastructure    → THE GATE: Lenis+GSAP bridge, reduced-motion
4  Layout Shell                → Nav, footer, page transitions, magnetic cursor
5  Homepage & Core Sections    → Static hero, stats, AI/ML section, testimonials
6  Service Pages + About/Team  → 4 service pages, about, team bios
7  Contact & Inquiry Form      → Multi-step form, Resend, RHF + Zod
8  Case Study Content          → 10+ illustrative case studies in Sanity
9  WebGL Hero                  → R3F canvas, GPU detection, iOS fallback
10 SEO, Performance & Launch   → Metadata, sitemap, JSON-LD, WordPress cutover
```

## Key Decisions

- **Next.js 15 (not 14)** — React 19, Turbopack stable, competitor parity
- **Lenis (not ScrollSmoother)** — smaller bundle, decoupled from GSAP
- **Motion v12 (not framer-motion)** — `framer-motion` is the deprecated package name
- **Per-route R3F canvas** — single hero scene only; no persistent canvas
- **Sanity for case studies** — 10+ generated illustrative scenarios, no fabricated client logos
- **dotLottie format** — `@lottiefiles/dotlottie-react`, ~80% smaller than classic Lottie

## What NOT to Build (v1)

- Blog / content marketing
- Live chat widget
- Live AI demo
- Dark/light mode toggle
- Pricing pages
- Client portal / authentication
- Fabricated client logos

---
*Initialized: 2026-05-16 | Next: `/gsd-discuss-phase 1`*
