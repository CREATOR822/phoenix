# Phase 1: Foundation & Brand System - Context

**Gathered:** 2026-05-16
**Status:** Ready for planning

<domain>
## Phase Boundary

This phase delivers two things that every downstream phase inherits: (1) the technical scaffold — Next.js 15, Tailwind v4, TypeScript, self-hosted fonts, Vercel CI/CD pipeline — and (2) the complete Phoenix Tech brand identity — logo mark, wordmark, color system, and typographic personality. Nothing visual can be built until this phase is complete.

</domain>

<decisions>
## Implementation Decisions

### Color System

- **D-01: Dark-only site** — Single dark theme, no light mode, no OS-preference toggle. Maximum cinematic impact. No `dark:` class variants needed — all tokens are dark by default.
- **D-02: Primary accent — Cyan / electric blue** — Tech-trustworthy, precise, enterprise-legible. Specific hex to be defined by planner in range `#00B4D8`–`#00D4FF`. Should sit at high contrast on `#0A0A0F` background.
- **D-03: Background — Near-black with warmth `#0A0A0F`** — Slightly warm dark, not pure black. Premium feel, easier on the eyes. All surface/card colors derive from this (e.g., `rgba(255,255,255,0.04)` glass cards).
- **D-04: Secondary accent — Claude's discretion** — A supporting accent (electric violet `#6C63FF` or similar) for gradient stops and hover states. Should complement cyan without competing.

### Logo

- **D-05: Icon mark + wordmark format** — A distinct geometric symbol alongside "PHOENIX TECH" as wordmark. Mark must be usable standalone as favicon, app icon, embroidered badge.
- **D-06: Mark concept — Abstract phoenix, upward motion** — Stylized rising form evoking a phoenix in ascent — not a literal bird. Geometric, angular, suggests elevation and transformation. No feathers, no wings. Think upward-pointing angular shape with implied movement.
- **D-07: Visual treatment — Sharp geometric, no curves** — Angles and vectors only. Engineered precision. The mark should look like it was built, not drawn. White or cyan fill on dark background.
- **D-08: Wordmark — Satoshi Black, all-caps, wide tracking** — `PHOENIX TECH` set in Satoshi 900 weight with generous letter-spacing (`tracking-[0.15em]` or wider). Consistent with heading style below.

### Typography

- **D-09: Display headings — All-caps, wide tracking, Satoshi Black (900)** — All primary headings (`h1`, `h2`, major section titles) in Satoshi Black, `text-transform: uppercase`, generous letter-spacing. Maximum visual authority on dark background.
- **D-10: Body copy — Inter Regular, relaxed line-height** — Paragraph text in Inter Regular with `line-height: 1.7–1.8`. Readable at length for service pages and case studies. Signals quality, non-rushed thinking.
- **D-11: Subheadings / labels — Claude's discretion** — Secondary headings (`h3`, `h4`, section labels) can use Satoshi Medium or Bold, sentence case or all-caps at smaller size. Claude to define the hierarchy.

### Token Structure

- **D-12: Single `@theme` in `globals.css`** — All tokens defined in one Tailwind v4 CSS-first `@theme` block. No separate token files. Colors, spacing, type scale, radius, shadows — all in one source of truth.
- **D-13: No hardcoded hex values outside `@theme`** — Any hex, rgb, or hsl value used in components must reference a CSS variable (`var(--color-accent)` style), never hardcoded.

### Scaffold & Infrastructure

- **D-14: Next.js 15 App Router with `(marketing)` route group** — Per architecture research: `src/app/(marketing)/` isolates the marketing shell from `/api/*` and `/studio`. Confirmed.
- **D-15: Self-hosted fonts via `next/font/local`** — Satoshi loaded from `/public/fonts/`, Inter from `/public/fonts/`. Zero layout shift. No Google Fonts CDN.
- **D-16: Vercel deployment** — `main` branch = production. Feature branches = preview URLs. Standard setup, no staging environment at infra level (Sanity handles staging via datasets).

### Claude's Discretion

- Secondary accent color selection (within electric violet / indigo family, to complement cyan)
- Specific type scale ratios (modular scale recommended — e.g., 1.25 or 1.333 ratio)
- Glass/surface card color derivation from background
- `h3`/`h4`/label hierarchy within the established Satoshi + Inter system
- Spacing scale — 4px base grid recommended

</decisions>

<canonical_refs>
## Canonical References

**Downstream agents MUST read these before planning or implementing.**

### Project Context
- `.planning/PROJECT.md` — Project goals, core value, constraints, key decisions
- `.planning/REQUIREMENTS.md` — FOUND-01..04 (scaffold), BRAND-01 (brand identity) — Phase 1 requirements with acceptance criteria
- `.planning/ROADMAP.md` — Phase 1 success criteria (5 criteria to verify against)

### Stack & Architecture
- `.planning/research/STACK.md` — Exact package versions: Next.js 15, Tailwind v4, `next/font/local`, Sanity v3. Read before any `package.json` changes.
- `.planning/research/ARCHITECTURE.md` — Three-ring model, `(marketing)` route group, folder structure. Read before scaffolding.

### Pitfall Prevention
- `.planning/research/PITFALLS.md` — Font shifting (pitfall #12), design token conventions, and the "no hardcoded hex" rule. Read before implementing tokens.

### Research Summary
- `.planning/research/SUMMARY.md` — Cross-cutting findings, conflict resolutions (Next.js 15 vs 14), and build order rationale.

</canonical_refs>

<code_context>
## Existing Code Insights

### Reusable Assets
- None — greenfield project. No existing components, hooks, or utilities.

### Established Patterns
- None yet — this phase establishes the patterns all subsequent phases follow.

### Integration Points
- This phase IS the integration point for all downstream phases. Design tokens defined here are consumed by every component in Phases 4–10. Font configuration here prevents layout shift across all pages.

</code_context>

<specifics>
## Specific Ideas

- **Reference sites:** Stripe, Linear, Vercel (animation/design bar); Framer (page transitions). The visual bar is explicitly set at these companies — not "inspired by" but "matches."
- **Logo non-negotiables:** No cartoon phoenix, no wings, no feathers. The mark must look like it could appear on a pitch deck, a hoodie, or a data center badge without irony.
- **All-caps headings example:** Section labels in all-caps wide tracking are used sparingly — every heading at all-caps risks fatigue. Hero `h1`, section `h2`, and section labels qualify. Body `h3`/`h4` may use normal case to break monotony.
- **Cyan on dark:** The electric blue accent must pass WCAG AA contrast against `#0A0A0F`. Verify with contrast checker during implementation — aim for ratio > 4.5:1 for body text uses.

</specifics>

<deferred>
## Deferred Ideas

None — discussion stayed within phase scope.

</deferred>

---

*Phase: 1-Foundation & Brand System*
*Context gathered: 2026-05-16*
