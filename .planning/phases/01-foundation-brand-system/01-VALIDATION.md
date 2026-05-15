---
phase: 1
slug: foundation-brand-system
status: draft
nyquist_compliant: false
wave_0_complete: false
created: 2026-05-16
---

# Phase 1 — Validation Strategy

> Per-phase validation contract for feedback sampling during execution.

---

## Test Infrastructure

| Property | Value |
|----------|-------|
| **Framework** | Vitest + @testing-library/react + jsdom (Wave 0 installs) |
| **Config file** | `vitest.config.ts` — Wave 0 creates |
| **Quick run command** | `pnpm build && pnpm tsc --noEmit` |
| **Full suite command** | `pnpm test --run` |
| **Estimated runtime** | ~30 seconds (build) + ~10 seconds (tests) |

---

## Sampling Rate

- **After every task commit:** Run `pnpm build && pnpm tsc --noEmit`
- **After every plan wave:** Run `pnpm test --run`
- **Before `/gsd-verify-work`:** Build green + TypeScript clean + no hardcoded hex in src/ + Vercel preview URL confirmed
- **Max feedback latency:** 40 seconds

---

## Per-Task Verification Map

| Task ID | Plan | Wave | Requirement | Threat Ref | Secure Behavior | Test Type | Automated Command | File Exists | Status |
|---------|------|------|-------------|------------|-----------------|-----------|-------------------|-------------|--------|
| 1-01-01 | 01 | 1 | FOUND-01 | — | N/A | Smoke | `pnpm build` | ❌ W0 | ⬜ pending |
| 1-01-02 | 01 | 1 | FOUND-01 | — | N/A | Type check | `pnpm tsc --noEmit` | ❌ W0 | ⬜ pending |
| 1-01-03 | 01 | 1 | FOUND-02 | — | N/A | Unit | `pnpm test --run tests/fonts.test.ts` | ❌ W0 | ⬜ pending |
| 1-01-04 | 01 | 1 | FOUND-03 | — | N/A | Lint | `grep -rE "#[0-9A-Fa-f]{3,6}" src/ --include="*.tsx"` | ❌ W0 | ⬜ pending |
| 1-01-05 | 01 | 1 | BRAND-01 | — | N/A | Unit | `pnpm test --run tests/logo.test.tsx` | ❌ W0 | ⬜ pending |
| 1-01-06 | 01 | 1 | BRAND-01 | — | N/A | Integration | `pnpm test --run tests/layout.test.tsx` | ❌ W0 | ⬜ pending |
| 1-01-07 | 01 | 2 | FOUND-04 | — | N/A | Manual | Push to feature branch; verify Vercel preview URL in dashboard | Manual | ⬜ pending |

*Status: ⬜ pending · ✅ green · ❌ red · ⚠️ flaky*

---

## Wave 0 Requirements

- [ ] `vitest.config.ts` — Vitest config with jsdom environment
- [ ] `tests/setup.ts` — @testing-library/jest-dom setup
- [ ] `tests/fonts.test.ts` — verifies Satoshi/Inter CSS variables emitted on `<html>` element
- [ ] `tests/logo.test.tsx` — verifies Logo component renders mark-only, horizontal, and vertical variants
- [ ] `tests/layout.test.tsx` — verifies root layout applies correct className, background, and text color
- [ ] Framework install: `pnpm add -D vitest @vitejs/plugin-react jsdom @testing-library/react @testing-library/jest-dom`

---

## Manual-Only Verifications

| Behavior | Requirement | Why Manual | Test Instructions |
|----------|-------------|------------|-------------------|
| `@theme` custom properties resolve in CSS output | FOUND-03 | CSS variable resolution is a browser/PostCSS build-time concern — no unit test can fully validate end-to-end token resolution | Open browser devtools on `pnpm dev` → inspect `<html>` element → confirm all `--color-*`, `--space-*`, `--text-*` CSS variables are defined |
| Vercel preview URL generated on branch push | FOUND-04 | Requires live Vercel project connection and GitHub integration | Push feature branch to GitHub → check Vercel dashboard for preview deployment → click URL to confirm it loads |
| Zero CLS from font swap | FOUND-02 | CLS measurement requires real browser paint cycle | Load page in Chrome → open DevTools → Performance tab → record page load → verify Layout Shift score = 0 |

---

## Validation Sign-Off

- [ ] All tasks have `<automated>` verify or Wave 0 dependencies
- [ ] Sampling continuity: no 3 consecutive tasks without automated verify
- [ ] Wave 0 covers all MISSING references
- [ ] No watch-mode flags
- [ ] Feedback latency < 40s
- [ ] `nyquist_compliant: true` set in frontmatter

**Approval:** pending
