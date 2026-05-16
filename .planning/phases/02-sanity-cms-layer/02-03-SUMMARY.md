---
phase: 02-sanity-cms-layer
plan: 03
subsystem: cms-integration
tags: [sanity, draft-mode, revalidation, webhooks, visual-editing, next-sanity]
dependency_graph:
  requires: ["02-01", "02-02"]
  provides: ["draft-preview-routes", "revalidation-webhook", "layout-wiring", "homepage-fetch"]
  affects: ["src/app/layout.tsx", "src/app/(marketing)/page.tsx"]
tech_stack:
  added: []
  patterns:
    - defineEnableDraftMode for draft mode activation (next-sanity/draft-mode)
    - parseBody HMAC-SHA256 webhook validation (next-sanity/webhook)
    - SanityLive unconditional mount + VisualEditing gated on isEnabled
    - sanityFetch with homepageProbeQuery + revalidate:60 ISR fallback
    - Vitest alias array form for subpath mocking (next-sanity/*)
key_files:
  created:
    - src/app/api/draft-mode/enable/route.ts
    - src/app/api/draft-mode/disable/route.ts
    - src/app/api/revalidate/route.ts
    - tests/__mocks__/next-sanity-visual-editing.ts
    - tests/__mocks__/next-sanity-live.ts
    - tests/__mocks__/next-sanity-draft-mode.ts
    - tests/__mocks__/next-sanity-webhook.ts
  modified:
    - src/app/layout.tsx
    - src/app/(marketing)/page.tsx
    - vitest.config.ts
decisions:
  - "Vitest alias config switched from object to array form so subpath aliases (next-sanity/visual-editing etc.) take priority over the base next-sanity alias"
  - "next-sanity/webhook parseBody used in revalidate route (not next-sanity base) per pitfall 7 — raw stream must not be consumed before parseBody"
metrics:
  duration: "~15 minutes"
  completed: "2026-05-16"
  tasks_completed: 2
  files_changed: 10
---

# Phase 02 Plan 03: Draft Mode Routes, Revalidation Webhook, Layout Wiring Summary

**One-liner:** Complete Sanity preview + revalidation mechanism — three API routes, SanityLive/VisualEditing layout wiring, and homepage sanityFetch probe with HMAC-secured webhook.

## Tasks Completed

| Task | Description | Commit |
|------|-------------|--------|
| 1 | Three API routes: draft-mode enable, disable, revalidate webhook | de2d315 |
| 2 | Root layout wiring + homepage probe fetch + vitest subpath mocks | 0747072 |

## Route Files Created

| File | Lines | Description |
|------|-------|-------------|
| src/app/api/draft-mode/enable/route.ts | 8 | defineEnableDraftMode with SANITY_API_READ_TOKEN |
| src/app/api/draft-mode/disable/route.ts | 9 | draftMode().disable() + redirect to / |
| src/app/api/revalidate/route.ts | 35 | parseBody HMAC validation + revalidateTag dispatch |

## layout.tsx Changes

**Added:**
- `import { draftMode } from 'next/headers'`
- `import { VisualEditing } from 'next-sanity/visual-editing'`
- `import { SanityLive } from '@/sanity/lib/live'`
- `async` on function signature
- `const { isEnabled } = await draftMode()` as first body statement
- `<SanityLive />` unconditional in body
- `{isEnabled && <VisualEditing zIndex={1000} />}` conditional in body

**Preserved:**
- `metadata` export (title template, description) — unchanged
- Font imports (satoshi, inter, geistMono) — unchanged
- html className string with all three font variables — unchanged

## page.tsx Changes

**Added:**
- `import { sanityFetch } from '@/sanity/lib/live'`
- `import { homepageProbeQuery } from '@/sanity/queries'`
- `export const revalidate = 60`
- Async function signature
- `const { data } = await sanityFetch({ query: homepageProbeQuery })` as first body statement
- `{data && <></>}` at bottom (satisfies TypeScript "data is used" requirement, renders nothing)

**Preserved:**
- All existing JSX: eyebrow paragraph, h1, body copy paragraph, CTA anchor, Logo component
- All inline style attributes — unchanged

## Verification Results

### pnpm test:run
```
Test Files  6 passed (6)
     Tests  23 passed (23)
  Duration  ~1.2s
```
- tests/api/revalidate.test.ts: 4 passing
- tests/sanity/draft-mode.test.ts: 4 passing
- tests/layout.test.tsx: 2 passing
- All other suites: passing

### pnpm build
Exit code: 0

Route table from build output:
```
Route (app)                  Revalidate  Expire
┌ ○ /                                1m      1y
├ ○ /_not-found
├ ƒ /api/draft-mode/disable
├ ƒ /api/draft-mode/enable
├ ƒ /api/revalidate
├ ○ /apple-icon.png
├ ○ /icon.svg
└ ƒ /studio/[[...tool]]
```

### pnpm tsc --noEmit
Exit code: 0 — No errors found

## Deviations from Plan

### Auto-fixed Issues

**1. [Rule 3 - Blocking] Vitest failed to resolve next-sanity subpath imports**
- **Found during:** Task 2 — after adding VisualEditing import to layout.tsx, tests/layout.test.tsx failed with "Failed to resolve import 'next-sanity/visual-editing'"
- **Issue:** Vitest's object-form alias config matches `next-sanity` as a prefix for all subpaths including `next-sanity/visual-editing`, `next-sanity/live`, `next-sanity/draft-mode`, `next-sanity/webhook`. Subpath aliases added in the object were silently overridden by the base `next-sanity` alias.
- **Fix:** Converted `resolve.alias` from object form to array form so alias entries are evaluated in order. Listed all four subpath aliases before the base `next-sanity` alias. Created four new mock files:
  - `tests/__mocks__/next-sanity-visual-editing.ts` — stubs VisualEditing as vi.fn(() => null)
  - `tests/__mocks__/next-sanity-live.ts` — stubs defineLive
  - `tests/__mocks__/next-sanity-draft-mode.ts` — stubs defineEnableDraftMode
  - `tests/__mocks__/next-sanity-webhook.ts` — stubs parseBody
- **Files modified:** vitest.config.ts, +4 new mock files
- **Commit:** 0747072

## Known Stubs

None — the homepage `{data && <></>}` pattern is intentional (D-06 probe only); the data structure is typed and the conditional renders nothing. This is not a UI stub — no rendered content is expected from the probe query in Phase 2.

## Threat Flags

No new security-relevant surface beyond what the plan's threat model covers. All three trust boundaries (webhook HMAC, draft mode cookie, server-only token) are implemented per the threat register.

## Self-Check: PASSED

Files verified:
- src/app/api/draft-mode/enable/route.ts — FOUND
- src/app/api/draft-mode/disable/route.ts — FOUND
- src/app/api/revalidate/route.ts — FOUND
- src/app/layout.tsx — FOUND (async, SanityLive, VisualEditing)
- src/app/(marketing)/page.tsx — FOUND (revalidate:60, sanityFetch)

Commits verified:
- de2d315 — FOUND (three API routes)
- 0747072 — FOUND (layout wiring + homepage fetch)
