---
phase: 2
slug: sanity-cms-layer
status: draft
nyquist_compliant: false
wave_0_complete: false
created: 2026-05-16
---

# Phase 2 — Validation Strategy

> Per-phase validation contract for feedback sampling during execution.

---

## Test Infrastructure

| Property | Value |
|----------|-------|
| **Framework** | Vitest 4.1.6 + @testing-library/react 16.3.2 |
| **Config file** | `vitest.config.ts` (exists from Phase 1) |
| **Quick run command** | `pnpm test:run` |
| **Full suite command** | `pnpm test:run && pnpm tsc --noEmit` |
| **Estimated runtime** | ~20 seconds (tests) + ~30 seconds (tsc) |

---

## Sampling Rate

- **After every task commit:** Run `pnpm test:run`
- **After every wave:** Run `pnpm test:run && pnpm tsc --noEmit`
- **Before `/gsd-verify-work`:** Full suite green + `pnpm build` exit 0 + no `: any` in `src/sanity/types.ts`
- **Max feedback latency:** 50 seconds

---

## Per-Task Verification Map

| Task ID | Plan | Wave | Requirement | Threat Ref | Secure Behavior | Test Type | Automated Command | File Exists | Status |
|---------|------|------|-------------|------------|-----------------|-----------|-------------------|-------------|--------|
| 2-01-01 | 01 | 1 | CMS-01 | — | N/A | Static analysis | `grep -r ": any" src/sanity/types.ts` exits 1 (zero matches) | ❌ W0 | ⬜ pending |
| 2-01-02 | 01 | 1 | CMS-01 | — | N/A | Build check | `pnpm build` | ✅ exists | ⬜ pending |
| 2-01-03 | 01 | 1 | CMS-02 | — | N/A | Unit | `pnpm test:run -- tests/sanity/client.test.ts` | ❌ W0 | ⬜ pending |
| 2-01-04 | 01 | 1 | CMS-03 | — | draftMode() cookie is httpOnly | Unit | `pnpm test:run -- tests/sanity/draft-mode.test.ts` | ❌ W0 | ⬜ pending |
| 2-01-05 | 01 | 1 | CMS-04 | T-02-01 | HMAC validation rejects forged webhooks | Unit | `pnpm test:run -- tests/api/revalidate.test.ts` | ❌ W0 | ⬜ pending |
| 2-01-06 | 01 | 1 | CMS-04 | — | N/A | Static analysis | `grep "export const revalidate" src/app/\(marketing\)/page.tsx` | ❌ W0 | ⬜ pending |
| 2-01-07 | 01 | 2 | CMS-03 | — | N/A | Manual | Open browser → toggle draft mode → confirm visual-editing toolbar appears | Manual | ⬜ pending |
| 2-01-08 | 01 | 2 | CMS-04 | — | N/A | Manual | Publish in Studio → confirm page updates within 60s | Manual | ⬜ pending |

*Status: ⬜ pending · ✅ green · ❌ red · ⚠️ flaky*

---

## Wave 0 Requirements

- [ ] `tests/__mocks__/next-sanity.ts` — mock `createClient`, `parseBody`, `defineLive` for Vitest
- [ ] `tests/__mocks__/next-cache.ts` — mock `revalidateTag` for Vitest (Next.js cache functions)
- [ ] `tests/sanity/client.test.ts` — CMS-02: verify `createClient` reads `NEXT_PUBLIC_SANITY_DATASET` from env
- [ ] `tests/sanity/draft-mode.test.ts` — CMS-03: `draftMode()` mock behavior, enable/disable routes return correct status codes
- [ ] `tests/api/revalidate.test.ts` — CMS-04: `parseBody` mock, `revalidateTag` mock, secret header validation (401 on mismatch, 200 + tag revalidated on match)

---

## Manual-Only Verifications

| Behavior | Requirement | Why Manual | Test Instructions |
|----------|-------------|------------|-------------------|
| Draft preview visual indicator | CMS-03 | Requires running Sanity project with real preview secret and live Next.js server | Open browser → navigate to `/` → call `/api/draft-mode/enable?secret=...` → confirm @sanity/visual-editing toolbar appears |
| 60-second ISR revalidation timing | CMS-04 | End-to-end timing requires production Sanity webhook + deployed Vercel instance | Publish a Sanity document → measure time until live page reflects change (must be ≤ 60s) |
| Studio renders without X-Frame error | CMS-01 | Requires running Next.js server with real Sanity project ID | Navigate to `/studio` → confirm no `X-Frame-Options` CSP error in console |
| Dataset isolation (staging vs production) | CMS-02 | Requires two real Sanity datasets with different content | Set `NEXT_PUBLIC_SANITY_DATASET=staging` in `.env.local` → restart dev → confirm staging content appears; switch to `production` → confirm production content |

---

## Validation Sign-Off

- [ ] All tasks have `<automated>` verify or Wave 0 dependencies
- [ ] Sampling continuity: no 3 consecutive tasks without automated verify
- [ ] Wave 0 covers all MISSING references
- [ ] No watch-mode flags
- [ ] Feedback latency < 50s
- [ ] `nyquist_compliant: true` set in frontmatter

**Approval:** pending
