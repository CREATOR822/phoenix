# Roadmap: Phoenix Tech IT Solutions Website

## Overview

A 10-phase, dependency-driven build of a cinematic B2B marketing site that replaces an underperforming WordPress template. Each phase delivers an end-to-end user capability while honoring a strict construction order: the Next.js + Tailwind foundation precedes content schemas, which precede the animation infrastructure gate, which precedes any animated UI. WebGL is deliberately the second-to-last layer to keep LCP green throughout earlier phases. SEO and performance hardening anchor launch.

## Phases

**Phase Numbering:**
- Integer phases (1, 2, 3): Planned milestone work
- Decimal phases (e.g., 2.1): Urgent insertions added later (none yet)

- [x] **Phase 1: Foundation & Brand System** - Next.js 15 + Tailwind v4 scaffold, fonts, design tokens, and fresh brand identity
- [ ] **Phase 2: Sanity CMS Layer** - Schemas, datasets, typed content, draft mode, and on-demand revalidation
- [ ] **Phase 3: Animation Infrastructure (The Gate)** - Lenis↔GSAP bridge, reduced-motion contract, and primitive components
- [ ] **Phase 4: Layout Shell** - Global nav, footer, page transitions, and magnetic cursor
- [ ] **Phase 5: Homepage & Core Sections** - Static hero, stats, services preview, tech stack, testimonials, CTA
- [ ] **Phase 6: Service Pages, AI/ML & About/Team** - Four service detail pages plus company story and bios
- [ ] **Phase 7: Contact & Inquiry Form** - Multi-step RHF + Zod + Resend qualified-lead pipeline
- [ ] **Phase 8: Case Study Content** - 10+ illustrative case studies authored in Sanity and rendered on the site
- [ ] **Phase 9: WebGL Hero** - R3F particle/abstract scene with GPU detection and iOS fallback
- [ ] **Phase 10: SEO, Performance & Launch** - Metadata, sitemap, JSON-LD, CWV monitoring, and production cutover

## Phase Details

### Phase 1: Foundation & Brand System
**Goal**: A buildable Next.js 15 + Tailwind v4 codebase with a complete fresh brand identity and zero-CLS typography deployed via Vercel CI/CD
**Mode:** mvp
**Depends on**: Nothing (first phase)
**Requirements**: FOUND-01, FOUND-02, FOUND-03, FOUND-04, BRAND-01
**Success Criteria** (what must be TRUE):
  1. Developer runs `pnpm dev` on a fresh clone and gets a working Next.js 15 + TypeScript + Tailwind v4 app with no config errors
  2. Visitor loads any page and sees Satoshi (display) and Inter (body) render with zero font-induced layout shift (CLS contribution = 0)
  3. Designer can pick any brand color, spacing step, type size, or radius from a single `@theme` token source — no hardcoded hex values exist outside that file
  4. Pushing a branch produces a Vercel preview URL within 2 minutes; merging to `main` ships to production automatically
  5. Every page renders the new Phoenix Tech logo mark, wordmark, and primary/secondary/accent palette — no template residue remains
**Plans**: 1 plan
Plans:
- [x] 01-01-PLAN.md — Brand scaffold: Next.js 16.2.6 + Tailwind v4.3.0 + self-hosted fonts + @theme tokens + Phoenix Logo component + walking skeleton home page + Vercel CI/CD (manual dashboard setup pending)
**UI hint**: yes

### Phase 2: Sanity CMS Layer
**Goal**: A typed Sanity v3 content backbone with staging + production datasets, in-situ draft preview, and 60-second publish-to-live revalidation
**Mode:** mvp
**Depends on**: Phase 1
**Requirements**: CMS-01, CMS-02, CMS-03, CMS-04
**Success Criteria** (what must be TRUE):
  1. Content editor opens Sanity Studio and edits case studies, services, and team bios through fully typed schemas (zero `any` fields in generated types)
  2. Developer can switch the site between `production` and `staging` Sanity datasets via env var, with both populated and isolated from each other
  3. Editor toggles draft mode on the live site and sees unpublished content rendered in-place with a visible "Preview" indicator
  4. Editor clicks Publish in Studio and within 60 seconds the production page reflects the change without a redeploy (ISR revalidation webhook fires)
**Plans**: 4 plans
Plans:
- [ ] 02-01-PLAN.md — Sanity project creation (human action) + Wave 0 test infrastructure (mocks + test files)
- [ ] 02-02-PLAN.md — Package install, X-Frame-Options fix, Sanity configs, client layer, four schemas, typegen, Studio page
- [ ] 02-03-PLAN.md — Draft mode API routes, revalidation webhook route, root layout wiring, homepage probe fetch
- [ ] 02-04-PLAN.md — Staging dataset seeding (human action), webhook configuration, end-to-end CMS-03 + CMS-04 verification

### Phase 3: Animation Infrastructure (The Gate)
**Goal**: A verified Lenis↔GSAP↔ScrollTrigger bridge, a global reduced-motion contract, and reusable animation primitives that every later phase depends on
**Mode:** mvp
**Depends on**: Phase 2
**Requirements**: ANIM-01, ANIM-02, HERO-04
**Success Criteria** (what must be TRUE):
  1. A demo route scrolls smoothly under Lenis while GSAP ScrollTrigger updates pin/progress values without jitter (ticker bridge wired, `autoRaf: false`, `lagSmoothing(0)`)
  2. Developer can drop `<FadeIn>`, `<ScrollReveal>`, or `<StaggeredText>` into any section and animations work on first paint with no SSR hydration errors
  3. Toggling OS-level `prefers-reduced-motion: reduce` instantly disables every animation primitive site-wide and renders static end-states
  4. A single `useReducedMotion()` hook is the only source of truth — every primitive checks it before scheduling tween work

### Phase 4: Layout Shell
**Goal**: Persistent site chrome — navigation, footer, animated route transitions, and an accessible magnetic cursor — wrapping every page
**Mode:** mvp
**Depends on**: Phase 3
**Requirements**: ANIM-03, ANIM-04
**Success Criteria** (what must be TRUE):
  1. Visitor navigates between routes and sees a smooth Motion v12 `AnimatePresence` transition with no white flash and no layout jump
  2. Desktop visitor sees a custom magnetic cursor that snaps to interactive elements (links, buttons, form fields) and returns to default on leave
  3. Touch-device visitors and reduced-motion users see the native system cursor — magnetic cursor is fully disabled and unmounted (no event listeners attached)
  4. Keyboard users can tab through nav and footer with visible high-contrast focus rings on every interactive element
**Plans**: TBD
**UI hint**: yes

### Phase 5: Homepage & Core Sections
**Goal**: A complete homepage with static CSS-gradient hero, animated stats, services preview, tech-stack credibility row, illustrative testimonials, and primary CTA — no WebGL yet
**Mode:** mvp
**Depends on**: Phase 4
**Requirements**: PAGE-01, HERO-02, HERO-03, ANIM-05, BRAND-02, BRAND-03, BRAND-04
**Success Criteria** (what must be TRUE):
  1. Visitor landing on `/` sees a cinematic hero (static gradient version), services preview, animated stats, case study teaser, testimonials, and CTA — all in the brand system
  2. The H1 headline and primary CTA render as static HTML at full opacity in initial paint; LCP element is never the canvas or an opacity-0 node
  3. Visitor scrolls past the stats section and counters animate from 0 to their final values exactly once (no re-fire on scroll-back)
  4. AI/ML capability section names specific models (GPT-4o, Claude, LLaMA 3) and frameworks (LangChain, PyTorch, Hugging Face) — visible to CTO-tier visitors
  5. Tech stack logo grid and named-role testimonials (VP Engineering / FinTech startup / etc.) render on the homepage as credibility signals
**Plans**: TBD
**UI hint**: yes

### Phase 6: Service Pages, AI/ML & About/Team
**Goal**: Four dedicated service detail pages plus the About/Team page with company story and member bios, all driven by Sanity
**Mode:** mvp
**Depends on**: Phase 5
**Requirements**: PAGE-02, PAGE-04
**Success Criteria** (what must be TRUE):
  1. Visitor can navigate to `/services/software-development`, `/services/ai-ml`, `/services/web-development`, and `/services/it-consulting` — each detailing capabilities, process, and outcomes
  2. AI/ML service page expands on the homepage AI/ML section with named models, frameworks, and use-case categories at full depth
  3. Visitor reads the About page and sees the Phoenix Tech company story and mission rendered from Sanity
  4. Visitor scrolls the team section and sees individual member bios pulled from Sanity (name, role, short bio) with no broken images or missing fields
**Plans**: TBD
**UI hint**: yes

### Phase 7: Contact & Inquiry Form
**Goal**: A multi-step qualified-inquiry form (project type, budget, timeline, contact details) wired to Resend email with full client + server validation
**Mode:** mvp
**Depends on**: Phase 6
**Requirements**: PAGE-05, CONT-01, CONT-02, CONT-03
**Success Criteria** (what must be TRUE):
  1. Visitor opens `/contact` and progresses through a multi-step form capturing project type (software dev / AI/ML / web / consulting), budget range, timeline, and contact info — each step validates before advancing
  2. Submitting the form sends a formatted email to the Phoenix Tech team via Resend from a verified domain with DKIM and SPF records passing
  3. Visitor sees real-time inline validation messages on every field (RHF + Zod) and cannot submit invalid data — server action rejects any client-bypass attempt
  4. Visitor sees a clear success state after submission with a confirmation message and a next-step suggestion

### Phase 8: Case Study Content
**Goal**: 10+ illustrative case studies authored in Sanity covering all four service verticals, plus the portfolio index and individual case study templates
**Mode:** mvp
**Depends on**: Phase 7
**Requirements**: PAGE-03
**Success Criteria** (what must be TRUE):
  1. Visitor browses `/case-studies` and sees an index of 10+ case studies spanning software dev, AI/ML, web, and consulting — each with industry, role attribution, and a hero metric
  2. Visitor clicks into any case study and sees a detail page with challenge, solution, tech stack used, and measurable results
  3. Each case study clearly frames itself as an illustrative scenario (industry/role attribution, no invented client logos) — passing a copywriting credibility audit
  4. Case studies are managed entirely in Sanity — adding an 11th case study requires no code changes

### Phase 9: WebGL Hero
**Goal**: A cinematic R3F WebGL hero scene that loads progressively, falls back gracefully on low-end / iOS Safari devices, and never blocks LCP
**Mode:** mvp
**Depends on**: Phase 8
**Requirements**: HERO-01
**Success Criteria** (what must be TRUE):
  1. Homepage hero renders a cinematic R3F particle/abstract scene dynamically imported with `ssr: false`, mounting only after the static H1 + CTA are painted
  2. Visitor on a low-end device or iOS Safari without a WebGL context sees the Phase 5 static CSS gradient hero — no broken canvas, no console errors, no white box
  3. Lighthouse LCP on the homepage remains within the green band (≤ 2.5s on mobile) after the canvas ships — verified on real iPhone and Pixel 5a
  4. GPU detection logic chooses scene quality (particle count / shader complexity) tier-by-tier and degrades gracefully on integrated GPUs

### Phase 10: SEO, Performance & Launch
**Goal**: Per-page metadata, sitemap, JSON-LD, and real-user CWV monitoring shipped — site launches to phoenixtechitsolutions.com replacing the WordPress template
**Mode:** mvp
**Depends on**: Phase 9
**Requirements**: SEO-01, SEO-02, SEO-03, SEO-04
**Success Criteria** (what must be TRUE):
  1. Every page has a unique title, meta description, and Open Graph image — sourced from Sanity for content pages, no defaults or duplicates anywhere
  2. `sitemap.xml` and `robots.txt` generate automatically and include every static route plus all dynamic case study and service slugs
  3. Homepage and service pages emit JSON-LD with Organization and ProfessionalService/Service schemas — validating clean in Google's Rich Results Test
  4. Vercel Speed Insights and Analytics dashboards show live LCP, CLS, and INP from real visitors on launch day with no data-collection gaps
  5. The new site replaces the WordPress template at phoenixtechitsolutions.com with zero broken links, zero 5xx errors, and zero CSP violations in the first hour of production traffic

## Progress

**Execution Order:**
Phases execute in numeric order: 1 → 2 → 3 → 4 → 5 → 6 → 7 → 8 → 9 → 10

| Phase | Plans Complete | Status | Completed |
|-------|----------------|--------|-----------|
| 1. Foundation & Brand System | 1/1 | Complete | 2026-05-16 |
| 2. Sanity CMS Layer | 0/4 | Not started | - |
| 3. Animation Infrastructure (The Gate) | 0/TBD | Not started | - |
| 4. Layout Shell | 0/TBD | Not started | - |
| 5. Homepage & Core Sections | 0/TBD | Not started | - |
| 6. Service Pages, AI/ML & About/Team | 0/TBD | Not started | - |
| 7. Contact & Inquiry Form | 0/TBD | Not started | - |
| 8. Case Study Content | 0/TBD | Not started | - |
| 9. WebGL Hero | 0/TBD | Not started | - |
| 10. SEO, Performance & Launch | 0/TBD | Not started | - |

---

*Last updated: 2026-05-16 — Phase 2 planned (4 plans across 4 waves)*
