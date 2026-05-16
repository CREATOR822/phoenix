# Project State

## Project Reference

See: .planning/PROJECT.md (updated 2026-05-16)

**Core value:** The website itself is proof of quality — a first-time visitor trusts Phoenix Tech enough to inquire within 60 seconds, purely from design and credibility signals.
**Current focus:** Phase 3 — Animation Infrastructure (The Gate)

## Current Position

Phase: 3 of 10 (Animation Infrastructure) — NOT STARTED
Plan: 0 of TBD in phase 3 — pending planning
Status: Phase 2 complete — all 4 plans executed, 10 staging documents seeded
Last activity: 2026-05-16 — Phase 2 complete: seeded staging dataset (2 case studies, 4 services, 2 team bios, 2 testimonials)

Progress: [##░░░░░░░░] 20%

## Performance Metrics

**Velocity:**
- Total plans completed: 5
- Average duration: 15 min
- Total execution time: 1.25 hours

**By Phase:**

| Phase | Plans | Total | Avg/Plan |
|-------|-------|-------|----------|
| 01-foundation-brand-system | 1 | 11 min | 11 min |
| 02-sanity-cms-layer | 4 | 63 min | 16 min |

**Recent Trend:**
- Last 5 plans: 01-01 (11 min), 02-01 (15 min), 02-02 (18 min), 02-03 (15 min), 02-04 (20 min)
- Trend: stable at ~16 min/plan

*Updated after each plan completion.*

## Accumulated Context

### Decisions

Decisions are logged in PROJECT.md Key Decisions table.
Recent decisions affecting current work:

- Vitest alias must be array form (not object) when mixing base + subpath aliases — object form silently uses base alias as prefix match for subpaths (e.g. 'next-sanity' matches 'next-sanity/webhook')
- sanity.config.ts 'use client' required as first line (SSR guard for Sanity Studio SPA)
- @sanity/client must be a direct dependency for TypeScript module augmentation in generated types.ts to resolve correctly
- Next.js 16 changed revalidateTag signature to 2 args (added profile param) — Wave 0 test stubs use 1-arg form; tests/types.d.ts provides compat overrides
- schema.json (typegen intermediate) gitignored; types.ts committed as source of truth
- Staging seeded with scripts/seed-staging.mjs using SANITY_API_WRITE_TOKEN (Editor-level); production remains empty
- Sanity project ID: edaxstg3 (first 8 chars — staging + production datasets confirmed)
- Sanity webhook config deferred until Vercel deployment URL is confirmed (FOUND-04 still pending)
- Next.js 16.2.6 installed (not 15.x) — create-next-app@latest installs 16 as of 2026-05-16; plan documents this is acceptable
- Lenis (not GSAP ScrollSmoother) — smaller bundle, decoupled, community standard
- Per-route R3F canvas (not persistent) — simpler integration
- `motion` v12 package (not `framer-motion`) — actively maintained successor
- Font CSS variables locked: --font-satoshi (display), --font-inter (body), --font-mono (code) — ALL downstream phases must use these exact names
- @theme inline required for font token references (CSS var() chain)
- Tailwind v4 CSS-first @theme confirmed — no tailwind.config.ts needed or present
- Vercel CI/CD: manual dashboard import required (Vercel CLI unavailable in build environment)

### Pending Todos

- Connect GitHub repo to Vercel dashboard (user action — vercel.com/new) — also needed to configure Sanity webhook URL
- Configure Sanity revalidation webhook once Vercel URL is known: sanity.io/manage → Settings → Webhooks → URL: https://<vercel-url>/api/revalidate, secret = SANITY_REVALIDATE_SECRET
- Add Vercel CORS origin to Sanity: sanity.io/manage → Settings → API → CORS origins
- Evaluate Inter variable font sizes (344KB+) for LCP impact at Phase 10

### Blockers/Concerns

- Generated case study credibility is the highest reputational risk — Phase 8 needs a copywriting QA gate
- Mobile / iOS Safari QA matrix required from Phase 9 onward (Mac Chrome lies about mobile WebGL perf)
- Inter variable fonts (344KB/378.9KB) exceed the 200KB per-file threshold in threat model T-01-06 — evaluate subsetting for Phase 10
- Vercel CI/CD not yet connected — blocks FOUND-04 verification and Sanity webhook configuration

## Deferred Items

Items acknowledged and carried forward:

| Category | Item | Status | Deferred At |
|----------|------|--------|-------------|
| Performance | Inter variable font subsetting (344KB+ files) | Phase 10 | 2026-05-16 |
| CMS | Sanity webhook configuration (needs Vercel URL) | post-Vercel-connect | 2026-05-16 |
| Feature | Live AI demo / interactive showcase | v2 | 2026-05-16 |
| Feature | Blog / thought leadership | v2 | 2026-05-16 |
| Feature | Dark/light mode toggle | v2 | 2026-05-16 |
| Feature | Multi-language (EN + regional) | v2 | 2026-05-16 |
| Feature | Cookie consent banner | v2 | 2026-05-16 |
| Feature | Real client logos grid | v2 | 2026-05-16 |

## Session Continuity

Last session: 2026-05-16
Stopped at: Phase 2 complete — all 4 plans executed, 10 staging documents seeded via scripts/seed-staging.mjs
Resume: /gsd-discuss-phase 3
