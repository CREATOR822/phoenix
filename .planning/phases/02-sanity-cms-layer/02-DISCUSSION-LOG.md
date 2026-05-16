# Phase 2: Sanity CMS Layer - Discussion Log

> **Audit trail only.** Do not use as input to planning, research, or execution agents.
> Decisions are captured in CONTEXT.md — this log preserves the alternatives considered.

**Date:** 2026-05-16
**Phase:** 2-sanity-cms-layer
**Areas discussed:** Studio location, Schema completeness, Draft preview surface, Revalidation strategy

---

## Studio Location

| Option | Description | Selected |
|--------|-------------|----------|
| Embedded at /studio (Recommended) | Studio runs inside Next.js at /studio using next-sanity App Router integration. One repo, one Vercel deploy, shared auth cookies. | ✓ |
| Standalone on sanity.io hosting | Studio deployed separately at e.g. studio.phoenixtechitsolutions.com. Requires separate deploy step and cross-origin cookie config for preview. | |

**User's choice:** Embedded at /studio (Recommended)
**Notes:** Standard next-sanity pattern; keeps everything in one Vercel deploy.

| Option | Description | Selected |
|--------|-------------|----------|
| No auth in Phase 2 (Recommended) | Studio accessible to anyone with the URL during development. Auth hardening deferred to Phase 10. | ✓ |
| Vercel password protection now | Protect /studio with Vercel's team password-protection feature. Requires Vercel Pro/Team plan. | |

**User's choice:** No auth in Phase 2 (Recommended)
**Notes:** Auth hardening is a Phase 10 concern; unblocks CMS work immediately.

---

## Schema Completeness

| Option | Description | Selected |
|--------|-------------|----------|
| Production-ready now (Recommended) | All three content types defined with full field sets, validation rules, and Portable Text config. Content editors can start authoring in Phase 2. | ✓ |
| Skeleton schemas only | Minimal type-safe stubs. Expand fields in Phases 5/6/8 when pages are built. Risks schema churn mid-build. | |

**User's choice:** Production-ready now (Recommended)
**Notes:** Better to define schemas fully now and avoid churn when content pages are built.

**Content types selected:** Case Studies, Services, Team Bios, Testimonials (all four)

| Option | Description | Selected |
|--------|-------------|----------|
| Yes — seed a few sample entries (Recommended) | 1-2 case studies, 4 services, 2-3 team bios, 2 testimonials created in Sanity staging. | ✓ |
| No — schema only, no content yet | Schemas defined, no content. Content enters in Phase 8 (case studies) and Phase 6 (team bios). | |

**User's choice:** Yes — seed a few sample entries (Recommended)
**Notes:** Seeds go into staging dataset. Production dataset starts empty.

---

## Draft Preview Surface

| Option | Description | Selected |
|--------|-------------|----------|
| Wire to the Phase 1 skeleton homepage (Recommended) | Add a simple Sanity document that the skeleton homepage fetches. Draft mode toggle shows/hides the unpublished version on /. | ✓ |
| Dedicated /preview-demo route | Create a standalone demo page just to prove preview works. More throwaway code deleted when Phase 5 arrives. | |
| Infrastructure only, visual proof deferred | Set up /api/draft-mode route and env vars; actual in-situ preview wired in Phase 5. CMS-03 won't fully pass until Phase 5. | |

**User's choice:** Wire to the Phase 1 skeleton homepage (Recommended)
**Notes:** Proves the full mechanism without throwaway routes; real pages in Phase 5 will replace the skeleton data fetch.

| Option | Description | Selected |
|--------|-------------|----------|
| Sanity Visual Editing toolbar (Recommended) | Use @sanity/visual-editing to mount the official Sanity overlay bar — "Viewing draft content" banner + exit button. | ✓ |
| Custom banner component | A simple fixed bar in brand colors showing "Preview mode active" with an exit link. Less dependency, more bespoke. | |

**User's choice:** Sanity Visual Editing toolbar (Recommended)
**Notes:** Content editors will recognize the standard Sanity UI.

---

## Revalidation Strategy

| Option | Description | Selected |
|--------|-------------|----------|
| Webhook + ISR fallback (Recommended) | Sanity webhook calls /api/revalidate → revalidateTag(). Pages also export revalidate: 60. Belt-and-suspenders: 60s guarantee regardless. | ✓ |
| Webhook-only | Webhook triggers revalidatePath/revalidateTag exclusively. No revalidate export on pages. Single missed webhook leaves stale content indefinitely. | |

**User's choice:** Webhook + ISR fallback (Recommended)
**Notes:** Belt-and-suspenders approach; meets CMS-04's 60s requirement even on webhook failure.

| Option | Description | Selected |
|--------|-------------|----------|
| SANITY_REVALIDATE_SECRET header check (Recommended) | /api/revalidate compares header against SANITY_REVALIDATE_SECRET env var, returns 401 on mismatch. Simple, standard. | ✓ |
| Sanity webhook HMAC signature verification | Use @sanity/webhook library for HMAC-SHA256 signature verification. More robust but adds dependency. | |

**User's choice:** SANITY_REVALIDATE_SECRET header check (Recommended)
**Notes:** Simple, no extra dependency, standard approach.

| Option | Description | Selected |
|--------|-------------|----------|
| Tag-based revalidation (Recommended) | Webhook payload _type field determines which tag to revalidate. Only affected pages regenerate. | ✓ |
| Full-site revalidation on publish | Any Sanity publish revalidates all known routes. Simpler but regenerates every page on every content edit. | |

**User's choice:** Tag-based revalidation (Recommended)
**Notes:** Efficient; maps _type to tag: caseStudy→case-studies, service→services, teamBio→team, testimonial→testimonials.

---

## Claude's Discretion

None — all gray areas had a clear user preference (all recommended options selected).

## Deferred Ideas

- Studio auth / access control → Phase 10 (pre-launch hardening)
- CSP headers for Sanity CDN domains → Phase 3 (after animation inline styles are finalized)
- Full case study content authoring (10+ entries) → Phase 8
- Sanity RBAC (per-editor roles) → v2
- Portable Text rendering components → Phase 5/6 (when content pages are built)
