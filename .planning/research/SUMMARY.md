# Research Synthesis — Phoenix Tech IT Solutions

**Project:** Cinematic B2B marketing website (services agency)
**Synthesized:** 2026-05-16
**Sources:** STACK.md, FEATURES.md, ARCHITECTURE.md, PITFALLS.md, PROJECT.md
**Overall confidence:** HIGH

---

## Executive Summary

Phoenix Tech is building a content-driven Next.js marketing site with a cinematic client-side animation layer — Stripe/Linear/Vercel/Framer is the explicit reference bar. The product replaces a broken WordPress template with a static-rendered, Sanity-backed site whose entire positioning argument is "the site itself is the proof of craft." This raises the execution stakes: the website must simultaneously achieve premium animation polish AND ship green Core Web Vitals AND present 10+ generated case studies that read as legitimate to skeptical CTOs and procurement teams.

The four research streams converge on a clear technical thesis: Next.js 15 + App Router + RSC for the data and SEO foundation, with a strictly client-isolated animation ring (GSAP + ScrollTrigger via useGSAP, Lenis, R3F dynamic-imported, Motion v12, dotLottie) layered on top, fed by a typed Sanity v3 schema. The single biggest cross-cutting risk is that animation craft and credibility fight against each other if executed naively — heavy animation degrades Core Web Vitals that drive B2B organic discovery, and generated case studies degrade the credibility the cinematic visuals are trying to earn. Both problems have well-documented solutions; both must be designed in from Phase 1, not patched at the end.

---

## Cross-Cutting Findings (Where Research Agrees)

1. **Animation is a thin client ring on top of server-rendered HTML — never mixed.** Three-ring model: server pages/data → server presentational → client animation. Every research file independently arrived here.

2. **Library ownership rules must be enforced from day one.** GSAP+ScrollTrigger owns scroll/timelines/magnetic-cursor. Motion owns transitions/hover/layout. Lenis owns page scroll. R3F owns WebGL only. Lottie owns icon loops only. Violating this causes transform fights.

3. **The Lenis ↔ ScrollTrigger sync is the foundational gate.** Pipe `lenis.raf(time*1000)` into `gsap.ticker.add`, set `lagSmoothing(0)`, `autoRaf: false`. Until verified, no scroll animation should be authored.

4. **The hero LCP element must NOT be animated.** Render H1 + static image at full opacity in initial HTML; layer WebGL canvas after. Animating opacity-0 LCP candidates doubles measured LCP and tanks SEO.

5. **`prefers-reduced-motion` is Phase-1 infrastructure, not polish.** Single `useReducedMotion()` hook ships first; every primitive checks it.

6. **Sanity production setup has well-known traps.** Pin API version to date string, configure CORS for localhost + production + `*.vercel.app`, two datasets (production + staging) from day one, draft mode through secret-guarded `/api/draft`.

7. **Generated case studies are the most credibility-fragile element.** Frame as illustrative scenarios — odd metrics, named tech stacks, architecture diagrams, explicit anonymity disclosure.

8. **Mobile (especially iOS) is the unforgiving QA target.** Mac Chrome lies about mobile perf. Pixel 5a + real iPhone in QA matrix from WebGL phase onward.

---

## Conflicts & Tradeoffs Requiring Decisions

**Conflict 1 — Next.js version:** PROJECT says 14; STACK strongly recommends 15. **Decision: Use Next.js 15.** React 19 + Turbopack stable + competitor parity. Logged in Key Decisions.

**Conflict 2 — Persistent R3F canvas vs per-route:** Architecture leaves it open. **Decision: Per-route canvas (single hero scene only)** — simpler.

**Conflict 3 — Smooth scroll: Lenis vs GSAP ScrollSmoother:** **Decision: Lenis** — community standard, smaller bundle, decoupled from GSAP.

**Conflict 4 — Package naming `framer-motion` vs `motion`:** Install `motion` v12 (the renamed package). Framer-motion is no longer actively developed.

**Tradeoff 1 — Multi-step vs single-step form:** Brief mandates qualified inquiry → multi-step justifies RHF + Zod + server action.

**Tradeoff 2 — Live AI demo:** Defer to post-launch. Don't gate launch on it.

**Tradeoff 3 — `next/image` for Sanity assets:** Use custom-loader pattern — Sanity CDN does transforms, `next/image` provides srcset and blur placeholder, bypasses Vercel image budget.

---

## Recommended Build Order (10 Phases)

| Phase | Focus | Key Mitigations |
|-------|-------|-----------------|
| 1 | Foundation — Next.js 15 scaffold, Tailwind v4, fonts, tokens | Font shifting, base perf budget |
| 2 | Sanity Layer — schemas, datasets, CORS, typegen, draft mode | CORS/draft traps, image CDN |
| 3 | Animation Infrastructure — Lenis↔GSAP sync, `useReducedMotion`, primitives | THE GATE — library conflicts, SSR errors |
| 4 | Layout Shell — nav, footer, page transitions, magnetic cursor | Cursor accessibility, focus states |
| 5 | Section Library + Pages (no WebGL) | LCP protection, scroll hijacking, counters |
| 6 | Contact Form — RHF + Zod + Resend + server action | Email deliverability, domain DKIM/SPF |
| 7 | Case Study Content — 10+ illustrative scenarios | Credibility collapse risk |
| 8 | WebGL Hero — R3F dynamic import, GPU detection, iOS fallback | CLS, LCP, iOS Safari context loss |
| 9 | Polish — dotLottie, hover microstates, gradient backgrounds | Lottie weight, animation pacing |
| 10 | SEO, Performance, Launch — metadata, sitemap, JSON-LD, Lighthouse | CWV scores, B2B organic discovery |

---

## Top 5 Risks

1. **Animated hero kills LCP → B2B organic traffic erodes.** Cinematic visuals vs discoverability. Mitigation: LCP element never animated as hard rule; Speed Insights from launch.

2. **Generated case studies destroy credibility.** "No real clients" is the project's biggest liability. Mitigation: illustrative-scenarios framing with explicit anonymity disclosure; architecture diagrams + odd metrics + named stacks; copywriting QA gate (Phase 7).

3. **Animation library wars (GSAP vs Motion transform fights).** Five-library stack is the highest-risk integration. Mitigation: ownership rule shipped as code in Phase 3 with separate primitives per engine.

4. **Sanity production misconfigurations surface on launch day.** CORS/draft-mode/dataset/image-CDN — silent in dev, loud in prod. Mitigation: Phase 2 stages two datasets, full CORS allowlist, working draft-mode on staging before content entry.

5. **Accessibility / reduced-motion neglected until end.** WCAG 2.3.3 violation is procurement disqualifier; retrofit is painful. Mitigation: `useReducedMotion()` is the first utility shipped (Phase 3); aggressive focus states (Phase 4).

---

## Go-Build Signal

**Ready to execute (HIGH confidence):** Tech stack, folder structure, Sanity schemas, animation infrastructure pattern, component/data boundaries, pitfall mitigations, build order, form/email pipeline.

**Needs decision before execution (low effort):** Display font (Satoshi recommended from Fontshare), primary accent color, four service slug names.

**Defer to phase-specific research:** Phase 7 case study industries/stacks (creative/strategic); Phase 8 cinematic concept (visual direction); Phase 10 JSON-LD schema selection.

**Not ready / requires validation:** Nothing. Research base is complete to begin Phase 1.

---

## Confidence Assessment

| Area | Confidence | Notes |
|---|---|---|
| Stack | HIGH | Versions verified against npm; widely deployed in competitor sites |
| Architecture | HIGH | Three-ring model + sync patterns backed by official docs |
| Features | HIGH | Reference sites set explicit bar |
| Pitfalls | HIGH | Each sourced to W3C/NN/g/official-docs/GSAP-forum |
| Case study positioning | MEDIUM | Judgment-driven, reputational risk if executed clumsily |
| Magnetic cursor specifics | MEDIUM | Pattern known; touch edge cases need Phase 4 spike |

**Overall: HIGH** — ready for requirements and roadmap definition.
