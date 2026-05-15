# Architecture Patterns — Phoenix Tech Marketing Site

**Domain:** Cinematic B2B agency marketing website (Next.js 14 App Router)
**Researched:** 2026-05-16
**Overall confidence:** HIGH (Next.js + Sanity patterns), MEDIUM (R3F persistent canvas, magnetic cursor specifics)

---

## 1. High-Level Architecture

The site is a **statically-rendered, content-driven marketing application** with a thin client-side animation layer riding on top of server components. Think of it as three concentric rings:

```
┌──────────────────────────────────────────────────────────────┐
│  RING 3 — CLIENT ANIMATION LAYER (client components only)    │
│  GSAP, ScrollTrigger, Lenis, R3F Canvas, Framer Motion,      │
│  magnetic cursor, Lottie. Mounted once at the root.          │
├──────────────────────────────────────────────────────────────┤
│  RING 2 — PRESENTATIONAL LAYER (server components default)   │
│  Pages, sections, MDX/portable text renderers. Receives      │
│  typed content from Ring 1 and emits HTML+metadata.          │
├──────────────────────────────────────────────────────────────┤
│  RING 1 — DATA LAYER (server-only)                           │
│  Sanity client + GROQ queries, typegen types, draft-mode,    │
│  generated Sanity image URLs, sitemap/metadata builders.     │
└──────────────────────────────────────────────────────────────┘
```

**Data direction is strictly one-way:** Sanity → Server Components → (props) → Client Components → DOM/Canvas. No client component ever fetches Sanity directly; no server component imports GSAP, R3F, or Framer Motion.

---

## 2. Folder Structure (App Router)

```
phoenix/
├── sanity.config.ts                  # Sanity Studio config (root)
├── sanity.cli.ts
├── src/
│   ├── app/                          # Next.js App Router
│   │   ├── (marketing)/              # Route group — public site, shared layout
│   │   │   ├── layout.tsx            # Persistent shell: cursor, R3F Canvas, Lenis, footer/nav
│   │   │   ├── page.tsx              # Home
│   │   │   ├── services/
│   │   │   │   ├── page.tsx          # Services index
│   │   │   │   └── [slug]/page.tsx   # Dynamic: software-dev, ai-ml, web-scale, it-consulting
│   │   │   ├── work/
│   │   │   │   ├── page.tsx          # Case studies index (filterable)
│   │   │   │   └── [slug]/page.tsx   # Individual case study
│   │   │   ├── about/page.tsx        # About + team
│   │   │   └── contact/page.tsx      # Inquiry form
│   │   ├── studio/[[...tool]]/       # Embedded Sanity Studio at /studio
│   │   │   └── page.tsx
│   │   ├── api/
│   │   │   ├── draft-mode/
│   │   │   │   ├── enable/route.ts   # Sanity → Next.js draft mode bridge
│   │   │   │   └── disable/route.ts
│   │   │   ├── contact/route.ts      # Form submission handler
│   │   │   └── revalidate/route.ts   # On-demand ISR webhook from Sanity
│   │   ├── sitemap.ts                # Dynamic sitemap (Sanity-aware)
│   │   ├── robots.ts
│   │   ├── opengraph-image.tsx       # Default OG, route-level overrides
│   │   ├── layout.tsx                # Root: html, fonts, metadata defaults
│   │   ├── globals.css               # Tailwind base + custom keyframes
│   │   └── not-found.tsx
│   │
│   ├── components/                   # Cross-feature, presentational
│   │   ├── ui/                       # Atoms: Button, Tag, Card, Section, Container
│   │   ├── animation/                # ANIMATION PRIMITIVES (see §6)
│   │   │   ├── FadeIn.tsx
│   │   │   ├── ScrollReveal.tsx
│   │   │   ├── StaggeredText.tsx
│   │   │   ├── MagneticArea.tsx      # Wraps children, attracts custom cursor
│   │   │   ├── Marquee.tsx
│   │   │   └── ParallaxLayer.tsx
│   │   ├── three/                    # R3F scenes (all client, dynamic-imported)
│   │   │   ├── HeroScene.tsx
│   │   │   ├── PersistentCanvas.tsx  # Root <Canvas>, mounted once
│   │   │   └── shaders/
│   │   ├── layout/                   # Nav, Footer, PageTransition, Cursor
│   │   │   ├── SiteNav.tsx
│   │   │   ├── SiteFooter.tsx
│   │   │   ├── MagneticCursor.tsx    # Single global instance
│   │   │   └── PageTransition.tsx    # Framer Motion AnimatePresence
│   │   └── sections/                 # Composed page sections (Hero, Stats, Testimonials, CTA)
│   │
│   ├── features/                     # Feature-scoped logic (see §5)
│   │   ├── case-studies/
│   │   │   ├── components/           # CaseStudyCard, CaseStudyFilter, CaseStudyHero
│   │   │   ├── queries.ts            # GROQ + typed fetchers
│   │   │   └── types.ts
│   │   ├── services/
│   │   │   ├── components/
│   │   │   └── queries.ts
│   │   ├── team/
│   │   └── contact/
│   │       ├── components/InquiryForm.tsx
│   │       └── schema.ts             # Zod validation
│   │
│   ├── sanity/                       # All Sanity-side code
│   │   ├── env.ts                    # Projectid, dataset, apiVersion
│   │   ├── client.ts                 # createClient + sanityFetch (typed)
│   │   ├── live.ts                   # defineLive for visual editing
│   │   ├── image.ts                  # urlFor builder
│   │   ├── queries/                  # Centralized GROQ
│   │   │   ├── home.ts
│   │   │   ├── services.ts
│   │   │   ├── caseStudies.ts
│   │   │   ├── team.ts
│   │   │   └── siteSettings.ts
│   │   ├── schemas/                  # Studio document/object types
│   │   │   ├── documents/
│   │   │   │   ├── caseStudy.ts
│   │   │   │   ├── service.ts
│   │   │   │   ├── teamMember.ts
│   │   │   │   └── siteSettings.ts
│   │   │   ├── objects/
│   │   │   │   ├── seo.ts
│   │   │   │   ├── cta.ts
│   │   │   │   ├── stat.ts
│   │   │   │   └── portableTextBlock.ts
│   │   │   └── index.ts
│   │   └── types.generated.ts        # `sanity typegen` output
│   │
│   ├── lib/                          # Pure utilities
│   │   ├── gsap/
│   │   │   ├── register.ts           # gsap.registerPlugin + ticker + Lenis bridge
│   │   │   └── timelines.ts          # Reusable timeline factories
│   │   ├── motion/                   # Framer Motion variant presets
│   │   ├── seo/                      # buildMetadata, jsonLd helpers
│   │   ├── analytics/
│   │   └── utils.ts                  # cn, formatters
│   │
│   ├── providers/                    # Client-side root providers
│   │   ├── AnimationProvider.tsx     # useGSAP init + ScrollTrigger registration
│   │   ├── LenisProvider.tsx         # ReactLenis with autoRaf:false
│   │   ├── CursorProvider.tsx        # Magnetic cursor state context
│   │   └── index.tsx                 # Composes all providers
│   │
│   ├── hooks/
│   │   ├── useIsomorphicLayoutEffect.ts
│   │   ├── useMediaQuery.ts
│   │   ├── useReducedMotion.ts
│   │   └── usePrefersTouch.ts
│   │
│   └── styles/
│       ├── globals.css
│       └── tokens.css                # CSS variables for design tokens
│
├── public/
│   ├── fonts/                        # Self-hosted display fonts
│   ├── lottie/                       # JSON Lottie files
│   └── models/                       # GLTF/GLB for R3F (if any)
├── next.config.mjs
├── tailwind.config.ts
└── tsconfig.json
```

**Why route group `(marketing)`?** Lets `/studio` and `/api/*` sit at the same URL level without inheriting the marketing layout (which mounts the heavy animation shell). Studio loads a bare HTML page; marketing routes share one persistent shell.

---

## 3. Component Boundaries & Communication

| Layer | Owns | Talks to | Never imports |
|---|---|---|---|
| `app/` pages | Routing, metadata, data orchestration | `sanity/` queries, `features/*`, `components/sections` | GSAP, R3F, Framer Motion directly |
| `sanity/` | All Sanity I/O, GROQ, typed fetchers | Sanity API only | Anything React-rendering |
| `features/*` | Domain UI + domain GROQ | `sanity/client`, `components/ui`, `components/animation` | Other `features/*` (cross-feature → promote to `components/sections`) |
| `components/sections` | Composed page-level blocks | `components/ui`, `components/animation`, `components/three` | `sanity/` directly (receive data as props) |
| `components/animation` | Primitives wrapping GSAP/Framer Motion | `lib/gsap`, `lib/motion` | Page-specific logic |
| `components/three` | R3F scenes | `lib/three`, `@react-three/drei` | DOM-side animation libs |
| `providers/` | Global client state (cursor, scroll, GSAP context) | `lib/*` | Sanity, page content |
| `lib/` | Pure functions, no React | — | React, Sanity client |

**Golden rule:** Sections receive **fully-typed Sanity data** as props. They never know where it came from. This keeps sections trivially storybookable and case-study-driven.

---

## 4. Data Flow

```
                       ┌───────────────────┐
                       │  Sanity Studio    │  (editor)
                       │  /studio/         │
                       └────────┬──────────┘
                                │ mutates
                                ▼
                       ┌───────────────────┐
                       │  Sanity Content   │  (datastore)
                       │  Lake + CDN       │
                       └────────┬──────────┘
                                │ webhook
                                ▼
                       ┌───────────────────┐
                       │  /api/revalidate  │  (on-demand ISR)
                       └────────┬──────────┘
                                │
            ┌───────────────────┼──────────────────────┐
            │                   │                      │
            ▼                   ▼                      ▼
   ┌────────────────┐  ┌────────────────┐    ┌────────────────┐
   │ Page (RSC)     │  │ generateStatic │    │ Draft-mode     │
   │ async fetch    │  │ Params (RSC)   │    │ sanityFetch    │
   │ via            │  │ for [slug]     │    │ (stega-encoded)│
   │ sanityFetch()  │  │                │    │                │
   └────────┬───────┘  └────────────────┘    └────────────────┘
            │ typed props
            ▼
   ┌──────────────────────────────────────────────┐
   │ Section components (server)                  │
   │   - Render HTML + structured data            │
   │   - Pass content props to client islands     │
   └────────┬─────────────────────────────────────┘
            │ props (serializable)
            ▼
   ┌──────────────────────────────────────────────┐
   │ Client islands (`"use client"`)              │
   │   - FadeIn, ScrollReveal, HeroScene, etc.    │
   │   - Wrap presentational children w/ motion   │
   └──────────────────────────────────────────────┘
```

**Key principles:**
- **One fetch per page** — top of `page.tsx`, then passed down. Avoid waterfalls.
- **GROQ shapes the response** — request exactly the fields the section needs; don't fetch full documents and discard.
- **Image URLs built server-side** — `urlFor(image).width(1600).fit('max').url()`, then handed to `<Image loader>` for client lazy-loading.
- **Draft mode is a separate code path** — `await draftMode()` toggles which client (CDN vs. preview) is used inside `sanityFetch`.

---

## 5. The Animation Stack — How Five Libraries Coexist

This is the single highest-risk integration. Each library has a defined territory:

| Library | Owns | Mount point |
|---|---|---|
| **Lenis** | Page scroll itself (one virtualized scroller) | `LenisProvider` at root layout |
| **GSAP + ScrollTrigger** | Scroll-driven timelines, complex sequences, hero stagger, marquee, pinning | `useGSAP` inside specific client components |
| **React Three Fiber** | WebGL hero, 3D backgrounds | `PersistentCanvas` mounted once in root client layout, dynamically imported with `ssr:false` |
| **Framer Motion** | Page transitions, gesture/hover micro-interactions, declarative variants on UI atoms | `AnimatePresence` in layout + per-component |
| **Lottie** (`lottie-react` or `@lottiefiles/dotlottie-react`) | Icon animations, micro-loops | Per-component, dynamic-imported |

### Pattern: Lenis ↔ ScrollTrigger sync

Both libraries run their own `requestAnimationFrame` loops. The fix every production site uses:

```ts
// providers/LenisProvider.tsx
"use client";
import { ReactLenis } from "lenis/react";
import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function LenisProvider({ children, lenisRef }) {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    function update(time: number) { lenisRef.current?.raf(time * 1000); }
    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);
    return () => gsap.ticker.remove(update);
  }, []);
  return <ReactLenis root options={{ autoRaf: false }} ref={lenisRef}>{children}</ReactLenis>;
}
```

ScrollTrigger reads scroll positions from the same RAF that drives Lenis, so triggers fire at the right pixel.

### Pattern: Framer Motion vs GSAP — no overlap

The community consensus (from the GSAP forums and multiple production blog posts) is:

- **Framer Motion** = anything tied to React state changes: enter/exit, layout animations, hover, drag, page transitions, variant-based component states.
- **GSAP** = anything tied to scroll, anything that requires a timeline of more than two steps, anything pinning or scrubbing, SVG path morphing, magnetic cursor physics.

If you ever animate the *same property* on the *same element* with both, GSAP wins (it writes directly to the inline style and bypasses React reconciliation). Avoid that by giving each its own elements.

### Pattern: R3F persistent canvas (optional, recommended)

The `react-three-next` starter from pmndrs is the reference. Architecture:

- A single `<Canvas>` mounted in the marketing layout, **not** in pages.
- Pages declare 3D content via a portal pattern (e.g., a `<Scene>` slot child of the layout).
- Route changes don't unmount the canvas → no WebGL context loss, no model re-parse.

Trade-off: more complex; if only the homepage hero uses 3D, a per-route `<Canvas>` is fine. **Decision rule:** persistent canvas only if 3D appears on ≥2 routes.

---

## 6. Animation Primitives — The Reusable Layer

These live in `components/animation/` and are the *only* thing pages call directly. They abstract away "GSAP vs Framer Motion" so authors of new sections never have to choose.

| Primitive | Engine | Purpose |
|---|---|---|
| `<FadeIn delay duration y>` | Framer Motion (`whileInView`) | Simple opacity/translate on enter |
| `<ScrollReveal>` | GSAP ScrollTrigger | Pinning/scrubbing, complex scroll narratives |
| `<StaggeredText>` | GSAP SplitText | Hero headline word/char stagger |
| `<MagneticArea strength>` | GSAP + cursor context | Attracts custom cursor + magnetic pull on child |
| `<Marquee speed direction>` | GSAP timeline | Infinite horizontal scroller |
| `<ParallaxLayer speed>` | GSAP ScrollTrigger | Depth layers in hero/about |
| `<Counter from to>` | GSAP + Intersection Observer | Animated stat counters |

Every primitive accepts a `wrapperElement` prop (default `div`), spreads `...props`, and respects `useReducedMotion()` — when the user prefers reduced motion, primitives render children unanimated.

---

## 7. Route Structure Specifics

### Services (`/services/[slug]`)

- Static at build time via `generateStaticParams` returning four slugs.
- Each service document in Sanity has: hero, narrative blocks (Portable Text), capability grid, related case studies (reference array), CTA.
- The `[slug]/page.tsx` resolves the document, then composes pre-built section components.

### Case Studies (`/work/[slug]`)

- Same pattern, but the index page (`/work`) is interactive (filterable by service tag). Filter UI is a client component reading the full pre-fetched list (10+ studies = small enough to ship once).
- Detail pages: long-form scroll narrative — image, stats counter, problem/approach/outcome, hero gallery. ScrollReveal heavy.

### Studio (`/studio`)

- Embedded Sanity Studio at `/app/studio/[[...tool]]/page.tsx`. Catch-all route to satisfy Studio's internal routing.
- Excluded from sitemap and `noindex`'d via metadata.

### API routes

- `POST /api/contact` — Zod-validated form → email (Resend) + optional Sanity inquiry document.
- `POST /api/revalidate` — Sanity webhook hits this on document publish; calls `revalidateTag('case-studies')` etc.
- `GET /api/draft-mode/enable|disable` — toggles preview cookie.

---

## 8. Image & Media Strategy

| Asset type | Source | Component | Loader |
|---|---|---|---|
| Case study photos, team headshots | Sanity assets | `next/image` | `@sanity/image-url` builder → `loader` prop |
| UI/decorative images | `/public` | `next/image` | default Next loader |
| Lottie | `/public/lottie/*.json` | dynamic-imported `<Lottie>` | n/a |
| 3D models | `/public/models/*.glb` | R3F `useGLTF` | drei `preload` |
| Fonts | Self-hosted `/public/fonts` | `next/font/local` | n/a |

**Sanity image pipeline:**
1. Editor uploads → Sanity asset pipeline stores original + metadata (LQIP, palette, dimensions).
2. Server component calls `urlFor(image).width(W).format('auto').url()` to produce the base URL.
3. Pass through a custom `next/image` `loader` that re-applies width param per srcset entry.
4. `placeholder="blur"` with the LQIP from Sanity → no layout shift, instant perceived load.

**Always set `sizes`.** Marketing hero: `sizes="100vw"`. Case study card grid: `sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"`.

**Priority hint** on above-the-fold hero only; everything else lazy.

---

## 9. SEO & Metadata Architecture

- Root `layout.tsx` exports a `metadata` object with defaults (title template, OG defaults).
- Each `page.tsx` exports `generateMetadata({ params })` that pulls SEO fields from the corresponding Sanity document (`seo.title`, `seo.description`, `seo.image`).
- Dynamic `opengraph-image.tsx` per route generates branded OG images server-side.
- `app/sitemap.ts` queries Sanity for all case study and service slugs and emits a typed sitemap.
- JSON-LD: server-rendered `<script type="application/ld+json">` blocks per route (Organization, Service, Article schemas).

---

## 10. Suggested Build Order

The dependency graph dictates a specific order. Each step unblocks the next.

1. **Foundation (week 1)**
   - Next.js + TypeScript + Tailwind + ESLint scaffold
   - `src/` layout, route group, base `app/(marketing)/layout.tsx` with stub nav/footer
   - Design tokens (CSS variables) → Tailwind theme extension
   - Self-hosted fonts via `next/font/local`
2. **Sanity layer (week 1-2)**
   - Studio config + initial schemas: `siteSettings`, `service`, `caseStudy`, `teamMember`
   - `sanity/client.ts` + `sanityFetch` + typegen pipeline
   - One end-to-end vertical: home page reads `siteSettings` and renders heading → proves the pipe
3. **Animation foundation (week 2)**
   - `lib/gsap/register.ts` + `LenisProvider` + `AnimationProvider` composed at root client layer
   - First two primitives: `<FadeIn>`, `<ScrollReveal>` — used to validate sync with Lenis
   - `useReducedMotion` wired throughout
4. **Layout primitives (week 2-3)**
   - `SiteNav` (sticky, scroll-aware), `SiteFooter`, `PageTransition`
   - `MagneticCursor` + `CursorProvider` + `<MagneticArea>` primitive
5. **R3F infrastructure (week 3)**
   - `PersistentCanvas` mounted in marketing layout, dynamic-imported `ssr:false`
   - Minimal hero scene (gradient shader plane) — prove no hydration error, no FOUC
6. **Section library (week 3-4)**
   - `Hero`, `Stats`, `ServicesGrid`, `CaseStudyTeaser`, `TestimonialMarquee`, `CTA`, `FAQ`
   - Each is dumb — accepts typed Sanity props
7. **Pages (week 4-5)**
   - Home → Services index → Service detail → Work index → Work detail → About → Contact
   - Build in this order because Home composes the same sections that downstream pages reuse
8. **Polish & ship (week 5-6)**
   - Real R3F hero (replace gradient with the cinematic scene)
   - Lottie icons in service grid and stats
   - SEO pass: metadata, OG images, sitemap, JSON-LD
   - Lighthouse + Core Web Vitals tuning
   - On-demand revalidation webhook from Sanity

**Critical dependency callouts:**
- Lenis + ScrollTrigger sync must work before any scroll-driven primitive ships, or you'll rewrite every animation.
- Sanity typegen must run before sections are built, or you'll re-type everything by hand.
- The `(marketing)` layout must mount the persistent canvas + cursor + Lenis before any individual page tries to use them.

---

## 11. Patterns to Follow

### Pattern: Server Component fetches, Client Component animates

```tsx
// app/(marketing)/work/[slug]/page.tsx — server component
import { sanityFetch } from "@/sanity/client";
import { CASE_STUDY_QUERY } from "@/sanity/queries/caseStudies";
import { CaseStudyHero } from "@/features/case-studies/components/CaseStudyHero";

export default async function Page({ params }: { params: { slug: string } }) {
  const study = await sanityFetch({ query: CASE_STUDY_QUERY, params });
  if (!study) notFound();
  return <CaseStudyHero study={study} />;
}
```

```tsx
// features/case-studies/components/CaseStudyHero.tsx — client
"use client";
import { FadeIn } from "@/components/animation/FadeIn";

export function CaseStudyHero({ study }: { study: CaseStudy }) {
  return (
    <section>
      <FadeIn><h1>{study.title}</h1></FadeIn>
      ...
    </section>
  );
}
```

### Pattern: useGSAP inside a scoped ref

```tsx
"use client";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";

export function ScrollReveal({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    gsap.from(ref.current, {
      opacity: 0, y: 40, duration: 0.8,
      scrollTrigger: { trigger: ref.current, start: "top 80%" }
    });
  }, { scope: ref });
  return <div ref={ref}>{children}</div>;
}
```

The `scope` option auto-cleans every tween + ScrollTrigger created inside on unmount.

---

## 12. Anti-Patterns to Avoid

### Anti-pattern: Fetching Sanity in client components
**Why bad:** Defeats SSR, ships the Sanity client to the browser, leaks tokens if not careful, breaks ISR.
**Instead:** Always fetch in `page.tsx` (server) and pass typed props to client islands.

### Anti-pattern: Multiple `<Canvas>` mounts during navigation
**Why bad:** New WebGL context per route, GLTF re-parse, memory churn, white flash.
**Instead:** Persistent canvas in layout, or accept the cost only if 3D appears on a single route.

### Anti-pattern: GSAP and Framer Motion fighting over the same element's `transform`
**Why bad:** GSAP writes inline styles, Framer Motion uses motion values — they overwrite each other.
**Instead:** Give each library its own wrapper element. GSAP animates the outer, Framer animates the inner.

### Anti-pattern: Smooth scroll without ScrollTrigger sync
**Why bad:** Triggers fire at the wrong scroll positions, animations stutter.
**Instead:** Always pipe Lenis's `raf` into `gsap.ticker`, set `lagSmoothing(0)`.

### Anti-pattern: Animating without a reduced-motion fallback
**Why bad:** Accessibility violation, motion sickness, fails WCAG.
**Instead:** Every primitive checks `useReducedMotion()` and short-circuits to a static render.

### Anti-pattern: Direct `gsap` import inside server components
**Why bad:** `window` reference crashes build.
**Instead:** All animation code lives behind `"use client"` and `useGSAP`.

### Anti-pattern: Storing animation state in React state
**Why bad:** Triggers re-renders every frame.
**Instead:** Use refs or GSAP's own state (it manages timelines independently of React).

---

## 13. Scalability Considerations

| Concern | At launch (10 case studies) | At 50 case studies | At 200 case studies |
|---|---|---|---|
| Build time | Full static, ~1 min | Full static, ~2-3 min | Switch to ISR with `revalidate: 3600` |
| Image transforms | On-demand via Sanity CDN | Same | Add Vercel image cache + extend stale-while-revalidate |
| GROQ queries | One fetch per page | Same | Add `projection` + paginate work index |
| Bundle | ~250-350 KB JS (R3F + GSAP) | Same | Code-split per route; lazy-load R3F scenes |
| Sanity rate limits | Negligible | Negligible | Pin queries via Sanity's CDN + Content Lake |

The architecture scales horizontally — adding case studies is a Sanity-only action. Adding *new section types* requires code in `components/sections/` and a schema in `sanity/schemas/`.

---

## Sources

- [How to Use GSAP With Next.js 14 and SSR Enabled — Stackademic](https://stackademic.com/blog/how-to-use-gsap-with-nextjs-14-and-ssr)
- [React & GSAP — Official GSAP Docs](https://gsap.com/resources/React/)
- [Smooth Scrolling in Next.js with Lenis & GSAP — DevDreaming](https://devdreaming.com/blogs/nextjs-smooth-scrolling-with-lenis-gsap)
- [Pattern(s) for synchronizing ScrollTrigger and Lenis — GSAP Forum](https://gsap.com/community/forums/topic/40426-patterns-for-synchronizing-scrolltrigger-and-lenis-in-reactnext/)
- [pmndrs/react-three-next starter](https://github.com/pmndrs/react-three-next)
- [Architecture for website with routes to entirely different canvases — pmndrs discussion](https://github.com/pmndrs/react-three-fiber/discussions/3221)
- [Unlocking the Third Dimension: R3F in Next.js Performance Playbook — Divyansh Sharma](https://medium.com/@divyanshsharma0631/unlocking-the-third-dimension-building-immersive-3d-experiences-with-react-three-fiber-in-next-js-153397f27802)
- [Sanity agent-toolkit best-practices/nextjs.md](https://github.com/sanity-io/agent-toolkit/blob/main/skills/sanity-best-practices/references/nextjs.md)
- [Visual Editing with Next.js App Router — Sanity Docs](https://www.sanity.io/docs/visual-editing/visual-editing-with-next-js-app-router)
- [sanity-io/next-sanity toolkit](https://github.com/sanity-io/next-sanity)
- [Rendering images in Next.js with next-sanity — Sanity Docs](https://www.sanity.io/docs/nextjs/next-sanity-image-component)
- [GSAP vs Framer Motion: Which to Choose — Codolve](https://codolve.com/blog/gsap-vs-framer-motion)
- [You Should Pick Only One: Framer Motion VS GSAP — CodeX/Medium](https://medium.com/codex/you-should-pick-only-one-framer-motion-vs-gsap-9c4352f571a4)
- [Building a Magnetic Cursor Effect That Actually Feels Good — 100daysofcraft](https://www.100daysofcraft.com/blog/motion-interactions/building-a-magnetic-cursor-effect)
- [Next.js Project Structure — Official Docs](https://nextjs.org/docs/app/getting-started/project-structure)
- [How to Build Reusable Architecture for Large Next.js Applications — freeCodeCamp](https://www.freecodecamp.org/news/reusable-architecture-for-large-nextjs-applications/)
- [How to Create a Reusable Fade-in Animation Component in React With GSAP — freeCodeCamp](https://www.freecodecamp.org/news/how-to-create-a-reusable-fade-in-animation-component-in-react-with-gsap/)
