# Phase 2: Sanity CMS Layer - Context

**Gathered:** 2026-05-16
**Status:** Ready for planning

<domain>
## Phase Boundary

A typed Sanity v3 content backbone with staging + production datasets, in-situ draft preview (visual editing toolbar), and 60-second publish-to-live revalidation. Phase 2 defines production-ready schemas for all four content types, seeds sample content, and proves the full preview + revalidation mechanism on the Phase 1 skeleton homepage. No rendering pages are built in this phase — that is Phase 5/6/8.

</domain>

<decisions>
## Implementation Decisions

### Studio Location
- **D-01:** Sanity Studio is embedded in the Next.js app at `/studio` using `next-sanity`'s App Router integration. One repo, one Vercel deploy. Studio lives at `src/app/studio/[[...tool]]/page.tsx`.
- **D-02:** No auth protection on `/studio` in Phase 2. The route is accessible to anyone with the URL during development. Auth hardening (middleware, Vercel password protection, Sanity RBAC) is deferred to Phase 10.

### Schema Completeness
- **D-03:** Schemas are production-ready in Phase 2 — all fields, validation rules, and Portable Text config defined. Content editors can start authoring immediately after Phase 2 completes.
- **D-04:** Four content types get schemas: **Case Studies**, **Services**, **Team Bios**, **Testimonials**.
  - _Case Study_: title, slug, industry, role attribution, hero metric, challenge (Portable Text), solution (Portable Text), tech stack (array of strings), measurable results (array), published date
  - _Service_: title, slug, tagline, description (Portable Text), capabilities (array), process steps (array with title + description), outcomes (array)
  - _Team Bio_: name, role, short bio, photo (Sanity image with alt)
  - _Testimonial_: quote, attributed role, attributed industry/company type (no real names or logos)
- **D-05:** Phase 2 seeds sample content: 2 case studies, 4 services (one per service vertical), 2 team bios, 2 testimonials. Seeds go into the `staging` dataset. The `production` dataset starts empty.

### Draft Preview Surface
- **D-06:** Draft preview is wired to the Phase 1 skeleton homepage (`/`). The homepage fetches a simple Sanity document (e.g., a "site settings" or first case study stub). Toggling draft mode shows the unpublished version on `/` — proves the full mechanism without throwaway code.
- **D-07:** The draft mode preview indicator uses the official `@sanity/visual-editing` overlay toolbar ("Viewing draft content" banner + exit button). This is what content editors will recognize in production.

### Revalidation Strategy
- **D-08:** Webhook + ISR fallback. Sanity webhooks call `/api/revalidate` → `revalidateTag()`. Pages also export `revalidate: 60` (time-based ISR fallback) so stale content self-heals even if a webhook fires. Both mechanisms active.
- **D-09:** Webhook secured by `SANITY_REVALIDATE_SECRET` header check. `/api/revalidate` compares the header against the env var and returns 401 if it doesn't match. No extra dependency required.
- **D-10:** Tag-based revalidation — the webhook payload's `_type` field determines which tag to revalidate (`revalidateTag('case-studies')`, `revalidateTag('services')`, `revalidateTag('team')`, `revalidateTag('testimonials')`). Only affected pages regenerate, not the entire site.

### Datasets
- **D-11:** Two Sanity datasets: `production` and `staging`. The active dataset is controlled via `NEXT_PUBLIC_SANITY_DATASET` env var. Both are isolated — staging edits never touch production data.
- **D-12:** Generated TypeScript types via `@sanity/codegen` (`sanity codegen`). Zero `any` fields in generated types (satisfies CMS-01). Types committed to `src/sanity/types.ts` (or generated file).

</decisions>

<canonical_refs>
## Canonical References

**Downstream agents MUST read these before planning or implementing.**

### Phase Requirements
- `.planning/REQUIREMENTS.md` §CMS — CMS-01, CMS-02, CMS-03, CMS-04 (the 4 requirements this phase must satisfy)
- `.planning/ROADMAP.md` §Phase 2 — Goal, success criteria, and dependency on Phase 1

### Architectural Contract (from Phase 1)
- `.planning/phases/01-foundation-brand-system/01-SKELETON.md` — Locked architectural decisions for all phases: directory structure (`src/app/(marketing)/`, `src/components/`, `src/lib/`), font CSS variable names (`--font-satoshi`, `--font-inter`, `--font-mono`), token strategy (`@theme` + `@theme inline`), package manager (pnpm), deployment (Vercel)
- `.planning/STATE.md` — Accumulated decisions from Phase 1 including Next.js 16.2.6 version, no tailwind.config.ts, and pending Vercel CI/CD connection

### Phase 1 Integration Points
- `src/app/layout.tsx` — Root layout where `VisualEditing` component and draft mode client wrapper will mount
- `src/app/(marketing)/page.tsx` — Skeleton homepage to be extended with Sanity data fetch and draft preview wiring
- `next.config.ts` — Security headers config (may need Sanity CDN domains added to CSP when CSP is introduced in Phase 3)

</canonical_refs>

<code_context>
## Existing Code Insights

### Reusable Assets
- `src/lib/utils.ts` — `cn()` helper (clsx + tailwind-merge); available for any new Sanity-aware UI components
- `src/components/brand/Logo.tsx` — Brand logo component; will appear in Studio header customization if desired
- `src/app/globals.css` — 75 design tokens available via Tailwind utilities; Studio uses its own CSS but any custom Studio components can reference brand tokens

### Established Patterns
- **Route group isolation**: `src/app/(marketing)/` isolates marketing routes. Sanity Studio lives at `src/app/studio/[[...tool]]/` — outside the marketing group, consistent with the architecture.
- **TypeScript strict mode**: `tsconfig.json` has strict mode. All Sanity schemas and generated types must be fully typed — no `any`.
- **pnpm workspace**: Package manager is pnpm 11.1.2. All new dependencies installed via `pnpm add`.
- **next/font/local**: Font CSS variables locked on `<html>` element — `--font-satoshi` (display), `--font-inter` (body), `--font-mono` (code). Sanity schemas do not touch fonts, but any custom Studio components or preview components must use these variables.

### Integration Points
- `/api/draft-mode` route (to create): enables/disables Next.js draft mode cookie; entry point for Sanity's "Open preview" button
- `/api/revalidate` route (to create): receives Sanity webhook payload, validates secret header, calls `revalidateTag()` per document type
- `src/sanity/` directory (to create): home for `client.ts`, `queries.ts`, `schema/` directory, and generated `types.ts`

</code_context>

<specifics>
## Specific Ideas

- Sanity project must have two datasets: `production` (empty at Phase 2 end) and `staging` (seeded with sample content)
- Studio embedded at `/studio` — use `next-sanity`'s `NextStudio` component with `defineConfig` from `sanity`
- Use `@sanity/visual-editing` for the preview overlay (the official toolbar, not a custom banner)
- Tag-based revalidation map: `caseStudy` → `case-studies`, `service` → `services`, `teamBio` → `team`, `testimonial` → `testimonials`
- `SANITY_API_READ_TOKEN` for server-side draft fetching; `NEXT_PUBLIC_SANITY_PROJECT_ID`, `NEXT_PUBLIC_SANITY_DATASET`, `NEXT_PUBLIC_SANITY_API_VERSION` as public env vars

</specifics>

<deferred>
## Deferred Ideas

- Studio auth / access control → Phase 10 (pre-launch hardening)
- CSP headers allowing Sanity CDN domains → Phase 3 (animation phase finalizes inline styles, then CSP is safe to add)
- Full case study content (10+ entries) → Phase 8 (dedicated content phase)
- Sanity RBAC (roles per editor) → v2 (not needed for single-editor launch)
- Portable Text rendering components → Phase 5/6 (when service and about pages are built)

</deferred>

---

*Phase: 2-sanity-cms-layer*
*Context gathered: 2026-05-16*
