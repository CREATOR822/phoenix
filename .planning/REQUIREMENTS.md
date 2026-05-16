# Requirements — Phoenix Tech IT Solutions Website

**Version:** v1
**Generated:** 2026-05-16
**Status:** Active — building toward these

---

## v1 Requirements

### FOUNDATION — Project Scaffold & Infrastructure

- [x] **FOUND-01**: Developer can scaffold the project with Next.js 15 (App Router), TypeScript, and Tailwind CSS v4 with zero config errors *(completed 2026-05-16 — Next.js 16.2.6 installed)*
- [x] **FOUND-02**: Visitor experiences zero layout shift from fonts — self-hosted Satoshi (display) and Inter (body) loaded via `next/font/local` *(completed 2026-05-16 — adjustFontFallback: "Arial")*
- [x] **FOUND-03**: Designer can implement any UI element using a complete design token system — colors, spacing, type scale, radius — defined in Tailwind v4 CSS-first `@theme` *(completed 2026-05-16 — 75 tokens in globals.css)*
- [ ] **FOUND-04**: Developer can deploy to a preview URL on every pull request and to production on merge, via Vercel CI/CD pipeline *(pending — manual Vercel dashboard import required)*

### CMS — Sanity Content Management

- [x] **CMS-01**: Content editor can manage all case studies, services, and team bios through Sanity v3 Studio with fully typed schemas (no untyped `any` fields) *(completed 2026-05-16 — 4 schemas + typegen with 0 any types)*
- [x] **CMS-02**: Developer can test content changes in a staging Sanity dataset without affecting the live production site *(completed 2026-05-16 — NEXT_PUBLIC_SANITY_DATASET env var controls active dataset)*
- [ ] **CMS-03**: Content editor can preview unpublished draft content in-situ on the Next.js site via Visual Editing mode before publishing
- [ ] **CMS-04**: Content editor can publish a Sanity document and see the change reflected on the live site within 60 seconds via on-demand ISR revalidation webhook (no manual redeploy)

### ANIMATION — Motion Infrastructure

- [ ] **ANIM-01**: Developer can add scroll-triggered animations to any section using a working Lenis smooth scroll ↔ GSAP ScrollTrigger integration (ticker bridge, `autoRaf: false`, `lagSmoothing(0)`)
- [ ] **ANIM-02**: Developer can apply `<FadeIn>`, `<ScrollReveal>`, and `<StaggeredText>` animation primitives to any section with a single component — all primitives respect `prefers-reduced-motion`
- [ ] **ANIM-03**: Visitor experiences smooth animated page transitions between routes via Motion v12 `AnimatePresence`
- [ ] **ANIM-04**: Desktop visitor sees a custom magnetic cursor that responds to interactive elements — automatically disabled on touch devices and when `prefers-reduced-motion` is active
- [ ] **ANIM-05**: Visitor sees homepage stat counters animate from zero to final values on first scroll into view (fires once, not on re-entry)

### PAGES — Site Structure

- [ ] **PAGE-01**: Visitor landing on the homepage sees: cinematic hero, services preview, animated stats, case study teaser, testimonials, and a primary CTA section
- [ ] **PAGE-02**: Visitor can navigate to a dedicated detail page for each of the 4 services: Software Development, AI/ML Applications, Web Development at Scale, IT Consulting — each page details capabilities, process, and outcomes
- [ ] **PAGE-03**: Visitor can browse a portfolio index of 10+ case studies and click into any individual case study page showing: the challenge, solution, tech stack used, and measurable results
- [ ] **PAGE-04**: Visitor can read about Phoenix Tech on an About page featuring company story and mission, and can view individual team member bios
- [ ] **PAGE-05**: Visitor can submit a qualified project inquiry through the Contact page

### HERO & WEBGL

- [ ] **HERO-01**: Homepage hero renders a cinematic WebGL scene (particle mesh or abstract 3D) using React Three Fiber, dynamically imported with `ssr: false`
- [ ] **HERO-02**: The homepage H1 headline and hero CTA render as static HTML above the WebGL canvas — LCP element is never inside the canvas and is never hidden by opacity-0 at load
- [ ] **HERO-03**: Visitor on a low-end device or iOS Safari with no WebGL context sees a beautiful static CSS gradient fallback hero with no broken canvas errors
- [ ] **HERO-04**: All animations globally stop and fall back to instant/static display when visitor has `prefers-reduced-motion: reduce` set in their OS

### CONTACT & LEADS

- [ ] **CONT-01**: Visitor can complete a multi-step inquiry form that qualifies their project by type (software dev / AI/ML / web / consulting), budget range, and timeline before collecting contact details
- [ ] **CONT-02**: Form submission sends a formatted email notification to the Phoenix Tech team via Resend, from a verified domain with DKIM/SPF records configured
- [ ] **CONT-03**: Visitor sees real-time inline validation errors on each form field (client-side RHF + Zod) and server-side validation catches any bypass attempts

### BRAND & CREDIBILITY

- [x] **BRAND-01**: Every page uses a complete, coherent fresh brand identity — logo mark, wordmark, primary/secondary/accent color palette, typographic scale — designed from scratch (no templates, no existing assets) *(completed 2026-05-16 — Logo SVG + @theme + walking skeleton)*
- [ ] **BRAND-02**: Homepage and AI/ML service page feature a dedicated section calling out specific AI/ML capabilities with named models (e.g., GPT-4o, Claude, LLaMA 3), frameworks (LangChain, PyTorch, Hugging Face), and use-case categories
- [ ] **BRAND-03**: Homepage features a tech stack logos grid showing the technologies Phoenix Tech builds with — visible credibility signal for CTO/tech-lead visitors
- [ ] **BRAND-04**: Homepage features a testimonials section with professional-quality illustrative endorsements attributed to named roles/industries (VP Engineering, FinTech startup, etc.)

### SEO & PERFORMANCE

- [ ] **SEO-01**: Every page has unique, Sanity-managed title, meta description, and Open Graph image — no default/duplicate metadata across pages
- [ ] **SEO-02**: Site generates a dynamic `sitemap.xml` and `robots.txt` automatically covering all pages including dynamic case study and service routes
- [ ] **SEO-03**: Homepage and service pages include JSON-LD structured data (Organization schema + ProfessionalService/Service schema) for rich search result eligibility
- [ ] **SEO-04**: Developer can monitor real-user performance metrics (LCP, CLS, INP) from launch day via Vercel Speed Insights and Analytics dashboards

---

## v2 Requirements (Deferred)

- Client logos grid — depends on real client permission; swap in when available
- Blog / thought leadership content — requires content strategy before build
- Live AI demo / interactive showcase — high complexity, defer post-launch
- Dark/light mode toggle — design system extension, not launch-critical
- Multi-language (EN + regional) — market expansion, not MVP
- Cookie consent / cookie banner — add before any analytics that requires consent

---

## Out of Scope

- **Client portal / login** — not a SaaS product; no authenticated user flows
- **E-commerce / payments** — service inquiry only, no transactions
- **Live chat widget** — adds complexity without first establishing base credibility
- **Stock photography** — brand damages credibility; custom or abstract visuals only
- **Pricing pages** — B2B consulting rates not listed publicly
- **Fabricated company logos** — case studies use industry/role attribution only, no invented logos

---

## Traceability

| REQ-ID | Roadmap Phase | Status |
|--------|---------------|--------|
| FOUND-01 | Phase 1 | Pending |
| FOUND-02 | Phase 1 | Pending |
| FOUND-03 | Phase 1 | Pending |
| FOUND-04 | Phase 1 | Pending |
| BRAND-01 | Phase 1 | Pending |
| CMS-01 | Phase 2 | Pending |
| CMS-02 | Phase 2 | Pending |
| CMS-03 | Phase 2 | Pending |
| CMS-04 | Phase 2 | Pending |
| ANIM-01 | Phase 3 | Pending |
| ANIM-02 | Phase 3 | Pending |
| HERO-04 | Phase 3 | Pending |
| ANIM-03 | Phase 4 | Pending |
| ANIM-04 | Phase 4 | Pending |
| PAGE-01 | Phase 5 | Pending |
| HERO-02 | Phase 5 | Pending |
| HERO-03 | Phase 5 | Pending |
| ANIM-05 | Phase 5 | Pending |
| BRAND-02 | Phase 5 | Pending |
| BRAND-03 | Phase 5 | Pending |
| BRAND-04 | Phase 5 | Pending |
| PAGE-02 | Phase 6 | Pending |
| PAGE-04 | Phase 6 | Pending |
| PAGE-05 | Phase 7 | Pending |
| CONT-01 | Phase 7 | Pending |
| CONT-02 | Phase 7 | Pending |
| CONT-03 | Phase 7 | Pending |
| PAGE-03 | Phase 8 | Pending |
| HERO-01 | Phase 9 | Pending |
| SEO-01 | Phase 10 | Pending |
| SEO-02 | Phase 10 | Pending |
| SEO-03 | Phase 10 | Pending |
| SEO-04 | Phase 10 | Pending |

**Coverage:** 33/33 v1 requirements mapped to exactly one phase. No orphans, no duplicates.

---

*Last updated: 2026-05-16 after roadmap creation (10 phases, full coverage)*
