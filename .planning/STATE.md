# Project State

## Project Reference

See: .planning/PROJECT.md (updated 2026-05-16)

**Core value:** The website itself is proof of quality — a first-time visitor trusts Phoenix Tech enough to inquire within 60 seconds, purely from design and credibility signals.
**Current focus:** Phase 2 — Sanity CMS Layer

## Current Position

Phase: 2 of 10 (Sanity CMS Layer) — IN PROGRESS
Plan: 3 of 4 in phase 2 — 02-03 complete
Status: Phase 2 executing — 02-01, 02-02, and 02-03 complete, 02-04 pending
Last activity: 2026-05-16 — 02-03 executed: draft mode routes, revalidation webhook, layout wiring, homepage probe fetch

Progress: [###░░░░░░░] 25%

## Performance Metrics

**Velocity:**
- Total plans completed: 4
- Average duration: 14 min
- Total execution time: 0.98 hours

**By Phase:**

| Phase | Plans | Total | Avg/Plan |
|-------|-------|-------|----------|
| 01-foundation-brand-system | 1 | 11 min | 11 min |
| 02-sanity-cms-layer | 3 | 47 min (est.) | 16 min |

**Recent Trend:**
- Last 5 plans: 01-01 (11 min), 02-01 (14 min), 02-02 (18 min), 02-03 (15 min)
- Trend: stable

*Updated after each plan completion.*

## Accumulated Context

### Decisions

Decisions are logged in PROJECT.md Key Decisions table.
Recent decisions affecting current work:

- Vitest alias must be array form (not object) when mixing base + subpath aliases — object form silently uses base alias as prefix match for subpaths
- sanity.config.ts 'use client' required as first line (SSR guard for Sanity Studio SPA)
- @sanity/client must be a direct dependency for TypeScript module augmentation in generated types.ts to resolve correctly
- Next.js 16 changed revalidateTag signature to 2 args (added profile param) — Wave 0 test stubs use 1-arg form; tests/types.d.ts provides compat overrides
- schema.json (typegen intermediate) gitignored; types.ts committed as source of truth
- Next.js 16.2.6 installed (not 15.x) — create-next-app@latest installs 16 as of 2026-05-16; plan documents this is acceptable
- Next.js 15 (not 14) — React 19 + Turbopack stable, competitor parity
- Lenis (not GSAP ScrollSmoother) — smaller bundle, decoupled, community standard
- Per-route R3F canvas (not persistent) — simpler integration
- `motion` v12 package (not `framer-motion`) — actively maintained successor
- Sanity custom-loader pattern for `next/image` — Sanity CDN transforms + Next blur placeholder, bypasses Vercel image budget
- Font CSS variables locked: --font-satoshi (display), --font-inter (body), --font-mono (code) — ALL downstream phases must use these exact names
- @theme inline required for font token references (CSS var() chain — RESEARCH pitfall 1)
- Tailwind v4 CSS-first @theme confirmed — no tailwind.config.ts needed or present
- Vercel CI/CD: manual dashboard import required (Vercel CLI unavailable in build environment)

### Pending Todos

- Connect GitHub repo to Vercel dashboard (user action — vercel.com/new)
- Evaluate Inter variable font sizes (344KB+) for LCP impact at Phase 10

### Blockers/Concerns

- Generated case study credibility is the highest reputational risk — Phase 8 needs a copywriting QA gate
- Mobile / iOS Safari QA matrix required from Phase 9 onward (Mac Chrome lies about mobile WebGL perf)
- Inter variable fonts (344KB/378.9KB) exceed the 200KB per-file threshold in threat model T-01-06 — evaluate subsetting for Phase 10
- Vercel CI/CD not yet connected — blocks FOUND-04 verification until user completes manual setup

## Deferred Items

Items acknowledged and carried forward:

| Category | Item | Status | Deferred At |
|----------|------|--------|-------------|
| Performance | Inter variable font subsetting (344KB+ files) | Phase 10 | 2026-05-16 |
| Feature | Live AI demo / interactive showcase | v2 | 2026-05-16 |
| Feature | Blog / thought leadership | v2 | 2026-05-16 |
| Feature | Dark/light mode toggle | v2 | 2026-05-16 |
| Feature | Multi-language (EN + regional) | v2 | 2026-05-16 |
| Feature | Cookie consent banner | v2 | 2026-05-16 |
| Feature | Real client logos grid | v2 | 2026-05-16 |

## Session Continuity

Last session: 2026-05-16
Stopped at: 02-03 complete — draft mode routes, revalidation webhook, layout wiring, homepage probe fetch — commit 0747072
Resume: /gsd-execute-phase 2 (continue with 02-04)
