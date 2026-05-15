# Technology Stack — Phoenix Tech IT Solutions

**Project:** Phoenix Tech IT Solutions — Cinematic B2B Marketing Website
**Researched:** 2026-05-16
**Overall confidence:** HIGH (versions verified against npm/official sources within the last 30 days)

## Executive Summary

This is a **2026-current** stack for a high-end agency marketing site. The base of Next.js 14 + App Router + TypeScript + Tailwind + GSAP + R3F + Sanity that the project specified is sound, but several items need version bumps and one architectural correction:

1. **Use Next.js 15, not 14** — Next.js 15 is the stable release as of March 2026, brings React 19 + stable Turbopack, and matches what the named competitors (Vercel, Linear, Framer) already run in production. Starting on 14 means starting one major version behind day-one.
2. **Use `motion` not `framer-motion`** — Framer Motion became `motion` (motiondivision/motion) in 2025. The `framer-motion` package still works but is no longer actively developed. Import path is `motion/react`.
3. **Use `@lottiefiles/dotlottie-react`, not `lottie-react`** — WASM runtime, ~80% smaller file size, materially better CPU/memory profile. Non-negotiable for an animation-heavy site that needs CWV scores.
4. **Use `lenis` (Darkroom Engineering), not `@studio-freight/lenis`** — Studio Freight retired in 2025; the deprecated package will not receive fixes.
5. **Add `@gsap/react`** for the `useGSAP()` hook — non-negotiable best practice for GSAP inside React 19 / App Router (automatic cleanup, SSR-safe).

Everything else (Tailwind v4, Sanity v3 with `next-sanity`, Vercel deploy) tracks current best practice.

## Recommended Stack

### Core Framework

| Technology | Version | Purpose | Why |
|------------|---------|---------|-----|
| Next.js | `^15.x` (latest stable) | App framework, SSR/SSG, routing, image/font optimization | Stable release as of Mar 2026. React 19 support, async Request APIs, Turbopack stable for dev. New-project default. Note: caching defaults changed (GET routes + Client Router Cache now uncached by default — explicit `revalidate` required). |
| React | `^19.x` | UI library | Bundled by Next 15. Required peer of R3F v9 + motion v12. |
| TypeScript | `^5.6+` | Type safety | Standard. Strict mode on. |
| Node.js | `>=20.x LTS` | Runtime | Required by Next.js 15. |

**Confidence: HIGH** — verified against Next.js official docs (March 2026).

### Styling

| Technology | Version | Purpose | Why |
|------------|---------|---------|-----|
| Tailwind CSS | `^4.x` | Utility-first CSS | GA since early 2025, production-battle-tested by 2026. CSS-first config via `@theme`, Lightning CSS engine, ~5x faster builds vs v3. **Zero reason to start a 2026 project on v3.** |
| `@tailwindcss/postcss` | latest | Tailwind ↔ Next.js bridge | Official PostCSS plugin path for Next App Router. |
| `tailwind-merge` | `^2.x` | Class deduplication | Standard pairing — resolves conflicting utilities at runtime. |
| `clsx` | `^2.x` | Conditional className helper | Tiny, ergonomic. Pair with `tailwind-merge` in a single `cn()` helper. |

**Confidence: HIGH** — Tailwind v4 verified GA, widely deployed.

### Animation Stack (Critical Path)

| Library | Version | Purpose | Why |
|---------|---------|---------|-----|
| `gsap` | `^3.13.x` (currently 3.15 stable) | Timelines, ScrollTrigger, complex sequencing | Industry standard for cinematic scroll work. **As of Apr 2024 / Webflow acquisition, 100% free including ALL bonus plugins (ScrollSmoother, SplitText, MorphSVG) — no Club GreenSock token needed.** |
| `@gsap/react` | `^2.x` | `useGSAP()` hook | **Non-negotiable for App Router.** Automatic cleanup of tweens/timelines/ScrollTriggers on unmount via internal `gsap.context()`. SSR-safe (uses `useIsomorphicLayoutEffect`). Drop in instead of raw `useEffect`. |
| `motion` | `^12.x` | Page transitions, layout animations, gesture micro-interactions | Renamed from `framer-motion` (2025). Import as `motion/react`. v12 adds hardware-accelerated `useScroll`/`scroll()` and new color spaces (oklch/oklab). |
| `@react-three/fiber` | `^9.x` (currently 9.6) | React renderer for Three.js (hero WebGL) | Pairs with React 19. v10 alpha exists with WebGPU support but **stay on v9 stable** for launch. |
| `@react-three/drei` | `^10.x` | R3F helpers (loaders, cameras, environment, shaders) | Save 20–30 LOC per scene element vs raw three. Standard companion. |
| `three` | `^0.170.x`–`^0.175.x` | WebGL engine | R3F treats `three` as a flexible peer — match a version drei publishes against. Verify drei's `peerDependencies` at install time. |
| `@react-three/postprocessing` | `^3.x` | Bloom, depth-of-field, chromatic aberration | The "cinematic" sheen the brief asks for. Optional but expected on Stripe/Linear-tier hero scenes. |
| `lenis` | `^1.x` | Smooth scroll | Darkroom Engineering (post-Studio-Freight). **Do NOT install `@studio-freight/lenis` — retired in 2025.** Import is `lenis/react`. Sync to `gsap.ticker` and disable lag smoothing. |
| `@lottiefiles/dotlottie-react` | `^0.x` (latest) | Icon micro-animations | WASM runtime, ~80% smaller files than legacy `lottie-react`, materially lower CPU/memory. Load via `next/dynamic` with `ssr: false`. |

**What NOT to use:**

| Don't | Why |
|-------|-----|
| `framer-motion` (the old name) | Renamed `motion`; old package no longer actively developed |
| `lottie-react` / `react-lottie` | Heavier, slower, JS-based renderer. dotLottie supersedes it for new projects |
| `@studio-freight/lenis` or `@studio-freight/react-lenis` | Org retired; package frozen |
| Raw `three.js` for hero scene | Possible, but R3F's declarative model is the agency standard and integrates with React state/Suspense cleanly |
| `react-spring` | Excellent library, but `motion` has won the React UI-animation category and pairs better with the rest of this stack |
| GSAP Premium plugins behind a paywall | They're all free now under Webflow ownership — install via the standard `gsap` package |

**Confidence: HIGH** — All versions verified against npm/GitHub within the last 30 days. The "framer-motion → motion" rename and "Studio Freight → Darkroom" handoff are documented in official migration guides.

### CMS

| Technology | Version | Purpose | Why |
|------------|---------|---------|-----|
| Sanity Studio | `^3.x` | Headless CMS editor (embedded route) | v3 is current GA. Embed under `/studio` route via `next-sanity` — no separate hosting. |
| `next-sanity` | `^12.x` (latest stable) | Official Sanity ↔ Next.js toolkit | Single-package install. Exposes `sanityFetch` (server-side, App Router data cache integrated), `SanityLive` (real-time updates), Draft Mode integration, Visual Editing, stega encoding for click-to-edit. |
| `@sanity/image-url` | `^1.x` | Image URL builder | Hot-paths into `next/image` for responsive case study hero images. |
| `@portabletext/react` | `^3.x` | Rich-text renderer | Sanity's structured content → React. Map block styles to Tailwind utilities. |
| API version | `2026-02-01` or newer date string | Sanity client config | Pin a recent date to lock in modern GROQ/query behavior. |

**Schema content types (recommended):**

```
- caseStudy        (title, slug, hero image, client, industry,
                     service vertical [enum: SoftwareDev|AIML|WebScale|Consulting],
                     summary, challenge, solution, outcome, metrics[], gallery[], stack[])
- teamMember       (name, role, bio, photo, social links)
- service          (title, slug, summary, body, benefits, deliverables, related case studies)
- siteSettings     (singleton — nav, footer, contact info, social, OG defaults)
- testimonial      (quote, attribution, company, photo)
```

**Confidence: HIGH** — verified against official Sanity Next.js docs (2026).

### Forms & Validation

| Library | Version | Purpose | Why |
|---------|---------|---------|-----|
| `zod` | `^3.23+` | Schema validation (shared client + server) | The standard. Pair `z.infer<>` for end-to-end types. |
| `react-hook-form` | `^7.x` | Form state | Performant (uncontrolled by default), tiny re-render footprint, excellent DX. |
| `@hookform/resolvers` | `^3.x` | RHF ↔ Zod bridge | One-liner integration. |
| Next.js Server Actions | built-in | Form submission handler | Modern Next.js path: form posts to server action, action validates with Zod, returns structured errors via `useActionState`. No API route needed. |

**Note:** For a *simple* contact form, Next 15's `useActionState` + Zod alone is enough (~30 LOC, no library). RHF is justified here because the "qualified inquiry form" requires multi-step UX, conditional fields (budget range gated by project type), and instant client-side validation feedback — RHF earns its keep.

**Confidence: HIGH** — battle-tested combo, current 2026 pattern.

### Email & Lead Delivery

| Technology | Version | Purpose | Why |
|------------|---------|---------|-----|
| `resend` | `^4.x` | Transactional email API | Purpose-built for Next.js. First-class server-action support. Generous free tier. **Verify a custom domain (DKIM/SPF) before launch** — unverified senders go to spam. |
| `react-email` (`@react-email/components`) | `^0.0.30+` | Email templates as React | Author the "new inquiry" email and the "thanks for reaching out" auto-reply as React components. Standard pairing with Resend. |

**Alternative considered:** Postmark for absolute deliverability priority. Resend wins on DX + Next.js fit; deliverability is competitive for transactional volume.

**Confidence: HIGH**

### Fonts & Iconography

| Asset | Source | Why |
|-------|--------|-----|
| **Primary display font (recommended)** | **Satoshi Variable** (Indian Type Foundry / Fontshare) | Geometric sans with personality. Used widely across creative agencies and tech startups for the exact "bold, confident" tone the brief requires. Variable weight = single file, modern. |
| **Alternative display** | **General Sans** (Fontshare) or **Clash Display** (Fontshare) | If Satoshi feels too common. Clash Display is bolder/more editorial for headlines specifically. |
| **Body / UI** | **Inter Variable** | Still the top free UI font in 2026. Hyper-legible at small sizes, 2000+ glyphs, variable. Pairs cleanly with Satoshi. |
| **Mono (code blocks in case studies)** | **JetBrains Mono** or **Geist Mono** | Geist Mono if you want to nod to Vercel's design language; JetBrains Mono if neutral. |
| **Font loader** | `next/font/local` (for Fontshare files) + `next/font/google` (for Inter) | Zero CLS, automatic self-hosting, no layout shift. Do not load fonts via `<link>` tags. |

**Icons:**

| Library | Version | Purpose | Why |
|---------|---------|---------|-----|
| `lucide-react` | `^0.4xx+` | UI iconography | **Default choice.** ~29.4M weekly downloads, ~16x more popular than Phosphor, near-1:1 source/bundle ratio (vs Phosphor's 16–18x overhead), excellent tree-shaking with Next 15 + Turbopack. 1,500+ icons. |
| `@phosphor-icons/react` | `^2.x` | Optional decorative icons | Only add if you need duotone/illustration weight for the service hero pages. Otherwise skip — extra bundle weight. |

**Custom illustrative work** — case study thumbnails, service-page hero illustrations — should be SVG assets in `/public` (optimized via SVGO), not from an icon library.

**Confidence: HIGH** — verified font + icon adoption data (Apr–May 2026).

### Observability & Performance

| Technology | Version | Purpose | Why |
|------------|---------|---------|-----|
| `@vercel/speed-insights` | `^1.x` | Real-user Core Web Vitals | Zero-config on Vercel. LCP/CLS/INP from actual visitors. **Mandatory for an animation-heavy site** — the only way to know if the WebGL hero is killing CWV in the wild. |
| `@vercel/analytics` | `^1.x` | Page-view + custom event analytics | Privacy-friendly, no cookie banner needed. Track "inquiry form submitted", "case study viewed", "service page CTA clicked". |
| Sentry (`@sentry/nextjs`) | `^8.x` | Error tracking | Optional but recommended for launch confidence. Catch hydration errors and R3F runtime issues. |

**Confidence: HIGH**

### Developer Tooling

| Tool | Version | Purpose |
|------|---------|---------|
| `eslint` + `eslint-config-next` | `^9.x` / matching Next 15 | Linting |
| `prettier` + `prettier-plugin-tailwindcss` | `^3.x` | Formatting + Tailwind class sorting |
| `@types/three` | matching `three` | Three.js types (R3F + drei need them) |
| `husky` + `lint-staged` | latest | Pre-commit hooks |
| `pnpm` | `^9.x` | Package manager (preferred over npm for this stack — faster, stricter peer dep resolution which matters with R3F) |

**Confidence: HIGH**

### Hosting & Deployment

| Service | Why |
|---------|-----|
| **Vercel** | As specified. Native Next.js 15 support, edge network, image optimization, zero-config Speed Insights, instant rollbacks. **The competitive references (Vercel, Linear, Framer) are all on Vercel — match the bar.** |
| **Sanity Hosted Studio** | Embed at `/studio` route — no extra deploy. |
| **Domain DNS** | Cloudflare or Vercel DNS. Either works; Cloudflare if you want WAF/bot protection. |

**Confidence: HIGH**

## Alternatives Considered

| Category | Recommended | Alternative | Why Not Chosen |
|----------|-------------|-------------|---------------|
| Framework | Next.js 15 | **Astro 5** | Astro is excellent for static content sites, but the brief mandates WebGL, magnetic cursor, page transitions, scroll-driven 3D — all React-heavy. Astro's "islands" model fights you when half the page IS the interactive layer. Next.js 15 + App Router + RSC gives you static-by-default rendering for SEO copy AND a full React tree for the cinematic surface. |
| WebGL | React Three Fiber | **Raw Three.js** | R3F is the industry-standard React abstraction — declarative, integrates with Suspense/state/refs, full ecosystem (drei, postprocessing, rapier for physics). Raw Three.js is fine for *one* scene but creates a lifecycle/cleanup burden inside React. R3F is what the named competitors use. |
| WebGL | R3F v9 stable | **R3F v10 alpha (WebGPU)** | v10 has WebGPU + TSL support and is genuinely exciting, but it's alpha. Don't ship a client website on alpha. Migrate post-launch if WebGPU adoption matters. |
| CMS | Sanity v3 | Contentful / Strapi / Payload | Sanity's portable text + structured content + Visual Editing in Next 15 + free tier is unmatched for this use case. Payload is the strongest alternative (self-hosted, TS-native) but adds infra burden. |
| CMS | Sanity v3 | **MDX in repo** | Tempting for 10 case studies, but the brief explicitly wants "content updates without code changes" — non-dev edits to case studies and team bios. MDX requires PR + deploy. |
| Smooth scroll | Lenis | **GSAP ScrollSmoother** | ScrollSmoother is good and now free. Lenis still wins on touch UX + Webflow/agency community standardization + tiny bundle. ScrollSmoother is an acceptable substitute if you want one fewer dep. |
| UI components | Hand-roll with Tailwind v4 | **shadcn/ui** | shadcn is excellent for app dashboards but *explicitly not the right fit for marketing sites* — its component primitives target form-heavy product UI. A cinematic marketing site is custom design top-to-bottom; you'd be deleting more shadcn than you use. Pull individual Radix primitives (`@radix-ui/react-dialog` for the inquiry modal, `@radix-ui/react-accordion` for FAQs) as needed. |
| Animation | `motion` v12 | **react-spring** | Both excellent. `motion` has won the React UI-animation category by adoption and integrates with the rest of the agency-stack defaults. |
| Lottie | `@lottiefiles/dotlottie-react` | `lottie-react` | dotLottie is materially smaller + faster (WASM). Only reason to use legacy `lottie-react` is if you have existing JSON-only assets you can't re-export. |
| Forms | RHF + Zod + server actions | Plain server actions + Zod | Plain works for a true one-shot contact form. RHF earns its slot because the brief specifies a *qualified* inquiry form with project type, budget range, timeline — i.e. conditional fields and multi-step UX. |
| Email | Resend | Postmark / SendGrid | Resend = best Next.js DX. Postmark wins if pure deliverability SLA matters more than DX (it doesn't here — low transactional volume). |

## Installation

```bash
# Bootstrap (Next 15 + TS + Tailwind 4 + App Router)
pnpm create next-app@latest phoenix \
  --typescript --tailwind --app --src-dir --import-alias "@/*"

cd phoenix

# Animation core
pnpm add gsap @gsap/react motion
pnpm add three @react-three/fiber @react-three/drei @react-three/postprocessing
pnpm add lenis
pnpm add @lottiefiles/dotlottie-react

# CMS
pnpm add next-sanity sanity @sanity/image-url @portabletext/react

# Forms + email
pnpm add react-hook-form zod @hookform/resolvers
pnpm add resend @react-email/components

# Icons + utility
pnpm add lucide-react clsx tailwind-merge

# Observability
pnpm add @vercel/speed-insights @vercel/analytics

# Dev
pnpm add -D @types/three prettier prettier-plugin-tailwindcss \
  eslint-config-prettier husky lint-staged
```

## Critical Setup Notes (Pass These to Implementation Phase)

1. **`useGSAP()` requires `"use client"`** at the top of any component using it. Wrap animation-heavy sections in client components; keep page-level metadata + content in server components for SEO.
2. **Dynamic-import the WebGL hero** with `ssr: false` via `next/dynamic`. A Three.js canvas cannot SSR. Pair with a static poster image as the LCP element to keep LCP under 2.5s.
3. **The hero LCP element should NOT be the WebGL canvas.** Use a static H1 + image as LCP; layer the canvas on top once loaded. This is how Stripe/Vercel/Linear keep LCP green with rich visuals.
4. **Lenis + GSAP wiring:** Add `lenis.raf(time * 1000)` to `gsap.ticker` and call `gsap.ticker.lagSmoothing(0)`. Otherwise ScrollTrigger fires on jittery scroll position.
5. **Sanity API version:** Pin to a date string like `'2026-02-01'` in `createClient` config — never `'v1'` or undated.
6. **Tailwind v4 config lives in CSS:** No more `tailwind.config.js`. Use `@theme` blocks in `globals.css` for design tokens (brand colors, font families, custom easing).
7. **`next/font/local`** for Satoshi (download `.woff2` from Fontshare → `/public/fonts/`), `next/font/google` for Inter. Both auto-self-host with zero CLS.
8. **Next 15 caching:** `fetch` is no longer cached by default. For Sanity reads, either pass `{ next: { revalidate: 60 } }` or use `sanityFetch` which handles this for you.

## Sources

### Core Framework
- [Next.js 15 release notes](https://nextjs.org/blog/next-15)
- [Next.js v15 upgrade guide](https://nextjs.org/docs/app/guides/upgrading/version-15)
- [Next.js 15 vs 14 comparison (Mar 2026)](https://www.iloveblogs.blog/post/nextjs-15-vs-14-performance-2026)

### Animation
- [GSAP on npm (3.15)](https://www.npmjs.com/package/gsap)
- [@gsap/react on npm](https://www.npmjs.com/package/@gsap/react)
- [GSAP + React official guide](https://gsap.com/resources/React/)
- [React Three Fiber GitHub](https://github.com/pmndrs/react-three-fiber)
- [R3F v9 migration guide](https://r3f.docs.pmnd.rs/tutorials/v9-migration-guide)
- [@react-three/fiber on npm (9.6.1)](https://www.npmjs.com/package/@react-three/fiber)
- [Framer Motion → Motion rename announcement](https://fireup.pro/news/framer-motion-becomes-independent-introducing-motion)
- [Motion upgrade guide](https://motion.dev/docs/react-upgrade-guide)
- [Motion changelog](https://github.com/motiondivision/motion/blob/main/CHANGELOG.md)
- [Lenis (Darkroom Engineering) GitHub](https://github.com/darkroomengineering/lenis)
- [Lenis + GSAP smooth scroll guide (2026)](https://devdreaming.com/blogs/nextjs-smooth-scrolling-with-lenis-gsap)
- [dotlottie-react on npm](https://www.npmjs.com/package/@lottiefiles/dotlottie-react)
- [LottieFiles dotlottie-react guide](https://developers.lottiefiles.com/docs/dotlottie-player/dotlottie-react/)

### Styling
- [Tailwind v4 announcement](https://tailwindcss.com/blog/tailwindcss-v4)
- [Tailwind + Next.js v4 setup](https://designrevision.com/blog/tailwind-nextjs-setup)
- [Tailwind v4 production review (2026)](https://trybuildpilot.com/488-tailwind-css-v4-review-2026)

### CMS
- [Sanity + Next.js official integration docs](https://www.sanity.io/docs/nextjs/introduction)
- [Visual Editing with Next.js App Router](https://www.sanity.io/docs/visual-editing/visual-editing-with-next-js-app-router)
- [next-sanity on npm](https://www.npmjs.com/package/next-sanity)
- [next-sanity GitHub](https://github.com/sanity-io/next-sanity)

### Forms & Email
- [Next.js Forms guide](https://nextjs.org/docs/app/guides/forms)
- [RHF + Zod + Server Actions guide](https://www.freecodecamp.org/news/handling-forms-nextjs-server-actions-zod/)
- [Resend Next.js docs](https://resend.com/docs/send-with-nextjs)

### Fonts & Icons
- [Best fonts for web design 2026](https://launchnow.design/blog/best-fonts-for-web-design-in-2026)
- [Satoshi font (Fontshare)](https://www.cdnfonts.com/satoshi.font)
- [Lucide vs Phosphor 2026 comparison](https://www.pkgpulse.com/guides/lucide-vs-heroicons-vs-phosphor-react-icon-libraries-2026)
- [React Icons bundle cost benchmark (2026)](https://medium.com/codetodeploy/the-hidden-bundle-cost-of-react-icons-why-lucide-wins-in-2026-1ddb74c1a86c)

### Performance
- [Vercel Speed Insights docs](https://vercel.com/docs/speed-insights)
- [Next.js Core Web Vitals optimization (2026)](https://shubhamjha.com/blog/core-web-vitals-nextjs-optimization)
- [Core Web Vitals 2026 — INP, LCP, CLS](https://www.digitalapplied.com/blog/core-web-vitals-2026-inp-lcp-cls-optimization-guide)
