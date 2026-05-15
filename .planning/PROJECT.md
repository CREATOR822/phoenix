# Phoenix Tech IT Solutions — Website

## What This Is

A cinematic, custom-built marketing website for Phoenix Tech IT Solutions, a service-based B2B tech company offering software development, AI/ML applications, web development at scale, and IT consulting. The site replaces an underperforming WordPress template and is designed from the ground up to establish credibility with enterprise buyers, CTOs, founders, and procurement teams through bold design, scroll-driven animations, and a compelling portfolio of generated case studies.

## Core Value

The website itself is proof of quality — a first-time visitor should trust Phoenix Tech enough to inquire within 60 seconds, purely from the design, credibility signals, and confidence of the work showcased.

## Requirements

### Validated

(None yet — ship to validate)

### Active

- [ ] Cinematic homepage with WebGL/particle background, scroll storytelling, and magnetic cursor
- [ ] Bold, fresh brand identity — new color system, typography, and visual language (no existing brand)
- [ ] Services section with 4 dedicated detail pages: Software Development, AI/ML Applications, Web Development at Scale, IT Consulting
- [ ] Portfolio / Case Studies page with 10+ generated realistic project showcases covering all 4 service verticals
- [ ] About / Team page with company story and team bios
- [ ] Contact / Get a Quote page with qualified inquiry form (project type, budget range, timeline)
- [ ] GSAP + ScrollTrigger scroll storytelling throughout
- [ ] Three.js or React Three Fiber WebGL background for hero section
- [ ] Framer Motion page transitions
- [ ] Lottie icon animations and micro-interactions
- [ ] Custom magnetic cursor
- [ ] Animated stat counters with real-looking metrics
- [ ] SEO-optimized structure (Next.js App Router, metadata, sitemap)
- [ ] Mobile-responsive across all pages
- [ ] Fast performance (Vercel edge deploy, optimized assets)

### Out of Scope

- Blog / content marketing — deferred until post-launch content strategy exists
- Client portal / login — not a SaaS product
- Live chat widget — adds complexity without first establishing base credibility
- E-commerce / payments — service inquiry only, not transactional
- Multi-language — English-only for launch

## Context

**Current site:** phoenixtechitsolutions.com — a WordPress theme site (zozothemes) with critical issues: broken stat counters showing 0%, broken links pointing to demo URLs, duplicate homepage sections, and positioning as a training/bootcamp platform rather than a premium services firm. The new site must completely replace this positioning.

**Competitive references:** stripe.com, linear.app, vercel.com, framer.com (animation/design bar); instrument.com, runway.ml (agency/AI confidence feel).

**Case studies:** No live client projects available for public showcase. The site should feature 10+ generated case studies that look realistic — varied industries, measurable outcomes, and credible project descriptions across all 4 service verticals.

**Target buyers:**
- CTOs / Tech leads — evaluate technical credibility and stack choices
- Founders / CEOs — need to trust fast, non-technical buyers
- Procurement / Ops teams — need process evidence and structured proposals

**Brand tone:** Bold and confident. Challenge the status quo. The site speaks first, the client listens.

## Constraints

- **Tech Stack**: Next.js 14 (App Router) + TypeScript + Tailwind CSS — chosen for SEO, performance, and maintainability
- **Animation**: GSAP + ScrollTrigger + React Three Fiber + Framer Motion + Lottie — cinematic level, no shortcuts
- **Hosting**: Vercel — edge network, zero-config deploys
- **CMS**: Sanity.io for case studies and team bios — allows content updates without code changes
- **Brand**: Full fresh design — color system, typography, logo concept all to be created
- **No real case studies**: All portfolio content is generated/illustrative — must look professional and credible

## Key Decisions

| Decision | Rationale | Outcome |
|----------|-----------|---------|
| Next.js 14 App Router | SEO-critical for B2B discoverability; server components reduce JS bundle | — Pending |
| Cinematic animation level | The site IS the proof of craft — underdelivering on animation undercuts the entire positioning | — Pending |
| Generate case studies | Early-stage company with no public project history; 10+ illustrated projects establishes pattern of work | — Pending |
| Fresh brand identity | Existing "phoenix" branding is underdeveloped; starting clean allows coherent visual system | — Pending |
| Sanity.io CMS | Allows non-dev content updates to case studies, team bios, and service descriptions post-launch | — Pending |

## Evolution

This document evolves at phase transitions and milestone boundaries.

**After each phase transition** (via `/gsd-transition`):
1. Requirements invalidated? → Move to Out of Scope with reason
2. Requirements validated? → Move to Validated with phase reference
3. New requirements emerged? → Add to Active
4. Decisions to log? → Add to Key Decisions
5. "What This Is" still accurate? → Update if drifted

**After each milestone** (via `/gsd-complete-milestone`):
1. Full review of all sections
2. Core Value check — still the right priority?
3. Audit Out of Scope — reasons still valid?
4. Update Context with current state

---
*Last updated: 2026-05-16 after initialization*
