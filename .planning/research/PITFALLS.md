# Domain Pitfalls — Cinematic Tech Agency Marketing Site

**Domain:** B2B agency marketing site with heavy animation (GSAP, R3F, Framer Motion, Lottie) on Next.js 14 App Router
**Researched:** 2026-05-16
**Overall confidence:** HIGH (verified across official docs, GSAP forum, Sanity docs, W3C/WCAG, NN/g, web.dev)

This catalog is opinionated and specific to Phoenix's stack and positioning. Generic "optimize images" advice is excluded. Each pitfall maps to a likely roadmap phase so research can be deferred or front-loaded appropriately.

---

## Critical Pitfalls

These cause rewrites, launch-blocking bugs, credibility collapse, or SEO catastrophe.

### Pitfall 1: GSAP on the server — `window is not defined` and hydration mismatch

**What goes wrong:** Importing GSAP/ScrollTrigger at module scope in a Server Component, or running `gsap.registerPlugin(ScrollTrigger)` outside an effect, throws `ReferenceError: window is not defined` during build/SSR. Using `useEffect` without proper cleanup leaves dangling ScrollTrigger instances after Fast Refresh and route changes, causing animations to "double-fire," jitter, or fail entirely after navigation.

**Why it happens:** Next.js App Router defaults to Server Components — no DOM, no `window`. GSAP plugins assume a browser. React Strict Mode (default in dev) double-invokes effects, multiplying ScrollTrigger registrations.

**Consequences:** Build failures, hydration warnings in production, ghost ScrollTriggers firing on the wrong pages, scroll positions misaligned after navigation, memory leaks.

**Prevention:**
- Every file using GSAP must start with `"use client"`.
- Use the official `useGSAP()` hook from `@gsap/react` instead of raw `useEffect`. It wraps `gsap.context()` and auto-reverts every animation, timeline, ScrollTrigger, and Draggable on unmount.
- Register plugins inside the hook scope, not at module top-level: `gsap.registerPlugin(useGSAP, ScrollTrigger)` is fine at top of a client file, but plugin-dependent setup must run after mount.
- After all animations are set up on a page, call `ScrollTrigger.refresh()` once to align triggers with the final layout (fonts loaded, images sized).
- Set `revertOnUpdate: true` if the animation depends on changing props/state.

**Detection:** Run a `next build` early — SSR errors surface immediately. Watch for `ScrollTrigger` warnings in console after route changes.

**Phase:** Animation infrastructure phase (foundational; before any scroll storytelling work).

---

### Pitfall 2: React Three Fiber Canvas blowing up SSR and shifting layout

**What goes wrong:** R3F's `<Canvas>` references WebGL/`window` and produces server HTML that differs from the client, causing hydration errors. Worse, if the canvas mounts after hydration with no reserved space, it pushes content down and tanks CLS. On mobile, an un-throttled R3F scene drains battery, heats the device, and stutters the entire page.

**Why it happens:** Canvas is inherently client-only. Without `dynamic(() => ..., { ssr: false })`, Next.js tries to render it on the server. Most starter tutorials show desktop-tuned scenes without `dpr` capping or frameloop throttling.

**Consequences:** Hydration errors in production (silent on Vercel logs, loud in Sentry), CLS spikes on hero (the very element judged by LCP), thermal throttling on iPhones, 30% battery drain in 10 minutes on Android mid-tier.

**Prevention:**
- Always import the canvas component via `next/dynamic` with `{ ssr: false }` and a placeholder of the exact same dimensions.
- Reserve canvas space with explicit `aspect-ratio` or fixed height in CSS — never let canvas determine layout.
- Cap `dpr={[1, 1.5]}` on the Canvas — never let mobile devices render at 3x retina.
- Use `frameloop="demand"` when the scene isn't actively animating, or `frameloop="always"` only when needed; pause on visibility loss via `IntersectionObserver`.
- Disable WebGL entirely on `prefers-reduced-motion` and below a perf budget (use `useDetectGPU` from `@react-three/drei` or a simple `navigator.hardwareConcurrency` check).
- Test on a real mid-tier Android (Pixel 5a or similar) — Mac Chrome lies about mobile performance.

**Detection:** Lighthouse mobile run with CPU 4x throttle; check `Web Vitals` reporter for CLS > 0.1 and LCP > 2.5s; thermal feel test on iPhone after 60s on hero.

**Phase:** Hero / WebGL phase (Phase 2 or 3 of build).

---

### Pitfall 3: Animation kills LCP because the LCP element is animated in

**What goes wrong:** The hero headline is the LCP candidate, but it's hidden with `opacity: 0` and animated in via GSAP/Framer Motion. The browser doesn't count the element as "rendered" until it's visible — LCP fires when the animation completes, not when paint happens. A 1.2s fade-in turns a 1.4s LCP into 2.6s.

**Why it happens:** Designers want a dramatic reveal. The standard pattern is `opacity: 0` → animate to 1. Chrome's LCP API ignores elements with `opacity: 0` until they become visible.

**Consequences:** "Poor" LCP rating from Chrome UX Report, real-user metric data feeds back into Google Search ranking, organic traffic erosion (the exact channel B2B inbound depends on).

**Prevention:**
- Render the LCP element (hero headline, hero image) at full opacity in initial HTML.
- Animate *secondary* elements in — subhead, CTA buttons, background particles. Never the headline itself.
- If you must animate the headline, use `transform` only (translateY) with `opacity: 1` initial state — the browser will count it.
- For above-the-fold text, prefer CSS `@keyframes` over JS — they begin paint immediately, not after hydration.
- Measure with `web-vitals` library in production; don't trust local Lighthouse alone.

**Detection:** Chrome DevTools Performance panel → check LCP marker timing vs visual paint. PageSpeed Insights → field data (CrUX) section.

**Phase:** Hero phase + ongoing on every animated page.

---

### Pitfall 4: Scroll hijacking instead of scroll-triggered animation

**What goes wrong:** Implementing custom scroll-speed override (Lenis/smooth-scroll with aggressive `lerp`, locomotive-scroll-style snap sections, or full-page-takeover sections that force users to scroll N times to advance). Users hit the page, scroll, feel the page resist them, and bounce. B2B CTOs especially hate this — they're evaluating the *product* (your engineering taste), not the *experience*.

**Why it happens:** "Cinematic" gets confused with "in control." Stripe/Linear/Vercel — the cited references — do *not* hijack scroll. They use scroll-*triggered* animations (ScrollTrigger pinning is acceptable when brief and clearly purposeful).

**Consequences:** NN/g classifies scrolljacking as a top-10 usability nightmare. Bounce rate increases, conversions drop, accessibility tools (keyboard, screen reader, browser find) break.

**Prevention:**
- Scroll position must always equal `window.scrollY`. Animation responds to scroll; scroll never bends to animation.
- Allowable: pinned sections via ScrollTrigger that release after one scroll-extent (e.g., 1.5× viewport height). Hard limit: 2 pinned sections per page.
- Forbidden: full-section snap, "scroll N times to advance" gating, fighting the user's wheel velocity.
- Test with keyboard (PgDn, Space, arrow keys), browser Find (Ctrl+F → jump to result), anchor links — all must work.
- If using Lenis: keep `lerp` ≥ 0.1 (default), do not chase 0.05 buttery-smooth — it feels broken on Mac trackpad.

**Detection:** Hand the laptop to a non-designer and watch them try to find the contact form. If they hesitate or scroll backward in confusion, you've over-animated.

**Phase:** Scroll storytelling phase — set the constraint before designers spec sections.

---

### Pitfall 5: Generated case studies that read as fake

**What goes wrong:** Vague "global SaaS firm" anonymity + round-number metrics ("500% growth") + stock-photo team shots + identical project structures across all 10 case studies. CTOs and procurement teams spot this in 30 seconds. The site loses the credibility battle the moment they click "Case Studies."

**Why it happens:** Time pressure makes the writer fall into formula: problem → solution → "amazing result." Real case studies have texture, constraints, tradeoffs, and odd-numbered metrics.

**Consequences:** Worse than no case studies. Active *negative* signal. The whole site's credibility collapses retroactively — "if these are fake, what else is fake?"

**Prevention:**
- Frame them as *illustrative scenarios* or *capability demonstrations*, not as past clients. Honesty is the credibility-preserving move. E.g., "Anatomy of an AI/ML rollout" rather than "Case Study: Acme Corp."
- If presented as case studies, use *plausible* details: real industry verticals, named tech stacks ("Postgres + pgvector + LangChain"), specific problem descriptions ("inventory reconciliation across 14 ERP instances"), and odd metrics ("reduced manual reconciliation time 73%, freeing 2 FTEs for new initiatives").
- Show process artifacts: architecture diagrams, decision trees, rollout timelines — these are hard to fake and signal engineering depth.
- Never use stock business photography. Use abstract visualizations, screen mockups, or commissioned illustrations.
- Include constraints and tradeoffs in each ("we chose Postgres over a vector DB because...") — fake case studies never admit constraints.
- One section explicitly states the studies are representative — risk-mitigation via honesty.

**Detection:** Show 3 case studies to someone unfamiliar with the company. If they ask "is this real?" you've failed. If they ask "how did you handle X?" you've succeeded.

**Phase:** Case studies content phase + a copywriting QA pass before launch.

---

### Pitfall 6: Sanity CORS, dataset, and draft-mode auth missing in production

**What goes wrong:** Local dev works. Deploy to Vercel. The case studies page shows "Failed to fetch." Sanity Studio embedded at `/studio` shows CORS errors. Draft mode shows stale or wrong content. Image transformations 404.

**Why it happens:** Sanity requires explicit CORS origin allowlisting per environment. Production domain, preview deployments (`*.vercel.app`), and Studio host all need separate entries with "Allow credentials" toggled correctly. `next.config.js` must whitelist `cdn.sanity.io` under `images.remotePatterns` for `next/image` to work. Draft Mode requires server-side `draftMode().enable()` triggered via a secure preview route, plus a different Sanity client (with `token`, `useCdn: false`, `perspective: "previewDrafts"`).

**Consequences:** Launch-day fire drill. CMS unusable for the client. Editors can't preview. Images broken.

**Prevention:**
- Set up Sanity project with TWO datasets from day one: `production` and `staging`. Switch via env var.
- Add CORS origins for: `http://localhost:3000`, production domain, `*.vercel.app` preview wildcard. Allow credentials for the Studio origin only.
- Configure `next.config.js`:
  ```js
  images: { remotePatterns: [{ protocol: "https", hostname: "cdn.sanity.io" }] }
  ```
- Build the Sanity client factory with explicit `useCdn`, `perspective`, and `stega` settings; instantiate separate clients for draft vs published reads.
- Implement Draft Mode via a `/api/draft` route guarded by a secret token (matches Sanity preview URL config).
- Pin the Sanity API version (`apiVersion: "2024-10-01"` style) — never use `"v1"` or omit; you'll get silent breakage on Sanity API changes.

**Detection:** Test the full content lifecycle on staging before launch: create draft → preview → publish → live update.

**Phase:** CMS integration phase (before content entry begins).

---

## Moderate Pitfalls

### Pitfall 7: Framer Motion and GSAP both manipulating the same element

**What goes wrong:** A component has a `motion.div` with `whileInView` + a `useGSAP` hook also animating its `transform`. The two libraries fight for the transform property — one resets the other, producing jitter or "snapping" mid-animation.

**Prevention:** Strict ownership rules:
- **Framer Motion:** page transitions, layout animations (`layout` prop), small UI state changes (hover, tap, drawer/modal open), `AnimatePresence` for mount/unmount.
- **GSAP + ScrollTrigger:** all scroll-driven sequences, hero text reveals, timeline-based section choreography, complex multi-element coordination.
- One element = one animation library. If both must touch it, wrap with two distinct elements (outer Framer for layout, inner GSAP for content motion).
- Document the rule in `.cursorrules` or a contributor doc so it survives turnover.

**Phase:** Animation infrastructure phase (set the rule), every component phase (enforce it).

---

### Pitfall 8: Lottie bundle and runtime weight

**What goes wrong:** `lottie-react` and `lottie-web` together add ~150KB to the JS bundle. Multiple Lottie players on one page create CPU thrashing — every player tick triggers a paint. JSON files of icon animations exported from After Effects can be 200-500KB each.

**Prevention:**
- Use `@dotlottie/react-player` or the `@lottiefiles/dotlottie-react` package — smaller runtime, supports the compressed `.lottie` format.
- Convert all `.json` Lottie assets to `.lottie` (often 60-90% smaller).
- Lazy-load all below-the-fold Lotties via `next/dynamic` + `IntersectionObserver` (only play when visible).
- Limit concurrent playing Lotties on screen to 2-3 max.
- For purely decorative icons, consider whether SVG + CSS animation is sufficient — Lottie is overkill for a 4-keyframe hover effect.

**Phase:** Component / micro-interaction phase.

---

### Pitfall 9: Magnetic cursor without touch / accessibility fallback

**What goes wrong:** A custom magnetic cursor that hides the native cursor (`cursor: none`). On touch devices, an invisible orphan cursor element runs RAF loops draining battery. Users with motor impairments who depend on OS-level cursor enlargement get overridden. Keyboard-only users get no visible focus indication.

**Prevention:**
- Gate the entire custom cursor behind `@media (any-hover: hover) and (pointer: fine)` — render nothing on touch.
- Never apply `cursor: none` globally — only on the specific zones where the magnetic effect operates. Native cursor remains for inputs, links, scrollbars.
- Honor `prefers-reduced-motion: reduce` — show the native cursor.
- Ensure `:focus-visible` styles are aggressive and visible — keyboard users see clear focus regardless of cursor state.
- Render the cursor element inside a `<div aria-hidden="true">` and never trap focus on it.

**Phase:** Interaction layer phase.

---

### Pitfall 10: Missing `prefers-reduced-motion` honor across all animation systems

**What goes wrong:** WCAG 2.3.3 violation; users with vestibular disorders get dizzy/nauseous; sites listed publicly for accessibility failures harm B2B credibility (procurement teams check this).

**Prevention:**
- Single shared utility hook: `useReducedMotion()` returns boolean from `window.matchMedia('(prefers-reduced-motion: reduce)')`.
- Every animation system reads it:
  - GSAP: `gsap.matchMedia()` with reduced-motion query → swap to no-op timeline or instant-state version.
  - Framer Motion: built-in `useReducedMotion()` hook.
  - R3F: skip mount of decorative Canvas entirely, or freeze to single frame.
  - CSS: `@media (prefers-reduced-motion: reduce) { * { animation: none !important; transition: none !important; } }` — last-resort blanket fallback.
- Critical: animations *triggered by interaction* (hover reveals, scroll storytelling) must be disabled, not just decorative loops.

**Phase:** Animation infrastructure phase — set the pattern before the first animation ships.

---

### Pitfall 11: SEO suffering despite SSR — metadata, OG, structured data gaps

**What goes wrong:** Next.js App Router SSR makes content crawlable, but SEO still requires explicit `generateMetadata` per page, OG images for social shares, JSON-LD structured data for organization/service schema, sitemap.xml, and robots.txt. Heavy animation work often crowds out this "boring" SEO foundation.

**Prevention:**
- Use the `Metadata` API in every `page.tsx` and `layout.tsx`. Title template at root layout, page-specific titles override.
- `app/sitemap.ts` and `app/robots.ts` as build-time generators — Next will serve them automatically.
- `Organization` + `ProfessionalService` + `Service` JSON-LD on home and service pages.
- Per-page `openGraph` images — at minimum, a branded template auto-generated via `next/og`.
- `generateMetadata` is async — fetch Sanity data and inject titles/descriptions from CMS.
- Note: Next.js streams metadata to UI but inlines it synchronously for crawler User-Agents (Twitterbot, Slackbot, Bingbot) — verify in production with curl + UA spoof.

**Phase:** SEO foundation phase (parallel with content) + ongoing on every new page.

---

### Pitfall 12: Web fonts blocking and shifting layout

**What goes wrong:** Self-hosted or Google Font requested via `<link>` blocks render, shows FOIT. When font swaps, headlines reflow → CLS spike. Heavy display fonts (the kind cinematic agencies pick) are 200KB+ each.

**Prevention:**
- Use `next/font/local` or `next/font/google` exclusively — handles preload, `font-display: swap`, and auto-applies size-adjust descriptors to minimize layout shift on swap.
- Subset fonts to Latin + extended Latin only unless multilingual.
- Two-font max (display + body). Variable fonts where possible.
- Preload only the weights actually used above the fold.

**Phase:** Brand / typography phase.

---

### Pitfall 13: Vercel image optimization budget and Sanity CDN double-processing

**What goes wrong:** Sanity already serves optimized images via its CDN with on-demand transforms. Running them through `next/image` again wastes Vercel's image optimization quota and adds latency.

**Prevention:**
- For Sanity images: use `@sanity/image-url` to build URLs with width/quality params, then either:
  - Pass that pre-optimized URL to a plain `<img>` with explicit `width`/`height` and `loading="lazy"`, or
  - Use `next/image` with `loader` configured to bypass Vercel and hit Sanity directly.
- Always specify `width` and `height` to prevent CLS.
- Use Sanity's `auto=format` to serve WebP/AVIF automatically.

**Phase:** Media pipeline phase (early — affects how content models are designed).

---

## Minor Pitfalls

### Pitfall 14: Animation libraries imported without tree-shaking

**What goes wrong:** `import * as THREE from 'three'` or `import gsap from 'gsap/all'` pulls everything. Bundle bloats by 200-400KB unnecessarily.

**Prevention:** Specific imports — `import { ScrollTrigger } from 'gsap/ScrollTrigger'`, named imports from `three`, etc. Run `@next/bundle-analyzer` periodically.

**Phase:** Performance audit pass (mid-build and pre-launch).

---

### Pitfall 15: Stat counter animations triggering on every scroll-back

**What goes wrong:** "Animated stat counter from 0 → 247%" re-runs each time the section enters viewport. By visit 3 the user is annoyed.

**Prevention:** ScrollTrigger `once: true` for counters, or store completion state in component. Counter ends at the real value within 1.5s max — long counts feel patronizing.

**Phase:** Component phase.

---

### Pitfall 16: Forgetting to test on Safari iOS

**What goes wrong:** iOS Safari handles `100vh`, `position: sticky`, smooth-scroll inertia, and WebGL contexts differently. R3F sometimes crashes on iOS due to context limits (Safari aggressively reclaims WebGL contexts when memory is constrained).

**Prevention:** Real-device test on iPhone (not just Chrome DevTools device mode) at every milestone. Use `100svh`/`100dvh` instead of `100vh` for full-height sections. Listen for `webglcontextlost` events and recover gracefully.

**Phase:** Every QA pass.

---

### Pitfall 17: Hard-coded service/case study count

**What goes wrong:** UI assumes exactly 4 services or 10 case studies. Content team adds an 11th → grid breaks, "View all" page paginates oddly.

**Prevention:** All counts derived from Sanity queries. Empty states designed. Pagination from day one if list grows.

**Phase:** Content modeling phase.

---

## Phase-Specific Warnings

| Phase Topic | Likely Pitfall | Mitigation |
|-------------|---------------|------------|
| Animation infrastructure | #1 GSAP SSR, #7 Framer/GSAP overlap, #10 reduced-motion | Establish `useGSAP`, define library ownership rules, ship reduced-motion utility first |
| Hero / WebGL | #2 R3F SSR/CLS, #3 LCP from animated reveal, #16 iOS WebGL | Dynamic import canvas, render LCP element opaque, real iPhone test |
| Scroll storytelling | #4 scroll hijacking, #1 ScrollTrigger cleanup | Constrain to scroll-triggered only, max 2 pinned sections, useGSAP everywhere |
| Case studies | #5 fake-looking content, #17 hard-coded counts | Frame as illustrative, plausible specifics, Sanity-driven counts |
| CMS integration | #6 Sanity CORS/draft mode, #13 image double-opt | Two datasets, explicit CORS, bypass next/image for Sanity URLs |
| Micro-interactions | #8 Lottie weight, #9 magnetic cursor accessibility | dotLottie format, gate cursor on hover+fine pointer |
| Brand / typography | #12 font shifting | next/font, variable fonts, size-adjust |
| SEO foundation | #11 missing metadata/JSON-LD | Metadata API discipline, sitemap.ts/robots.ts, structured data per page |
| Pre-launch QA | #14 bundle bloat, #15 counter annoyance, #16 iOS bugs | Bundle analyzer, ScrollTrigger once:true, iOS device matrix |

---

## Sources

**Stack & framework (HIGH confidence — official):**
- [React & GSAP — Official guide](https://gsap.com/resources/React/)
- [Using ScrollTrigger in Next.js with useGSAP() — GSAP forum](https://gsap.com/community/forums/topic/40128-using-scrolltriggers-in-nextjs-with-usegsap/)
- [GSAP & Next.js Setup: The BSMNT Way](https://basement.studio/blog/gsap-next-js-setup-the-bsmnt-way)
- [next-sanity — Official toolkit](https://github.com/sanity-io/next-sanity)
- [Visual Editing with Next.js App Router — Sanity Docs](https://www.sanity.io/docs/visual-editing/visual-editing-with-next-js-app-router)
- [Connect your content to Next.js — Sanity CORS](https://www.sanity.io/docs/connect-your-content-to-next-js)
- [Access Your Data (CORS) — Sanity Docs](https://www.sanity.io/docs/cors)
- [Next.js Metadata and OG images](https://nextjs.org/docs/app/getting-started/metadata-and-og-images)
- [Text content does not match server-rendered HTML — Next.js docs](https://nextjs.org/docs/messages/react-hydration-error)

**Performance & WebGL (HIGH confidence):**
- [Building Immersive 3D Experiences with React Three Fiber in Next.js — Performance Playbook](https://medium.com/@divyanshsharma0631/unlocking-the-third-dimension-building-immersive-3d-experiences-with-react-three-fiber-in-next-js-153397f27802)
- [Three.js Tips and Tricks](https://discoverthreejs.com/tips-and-tricks/)
- [WebGL in Mobile Development: Challenges and Solutions](https://blog.pixelfreestudio.com/webgl-in-mobile-development-challenges-and-solutions/)
- [Optimize Lottie animations — LottieFiles](https://lottiefiles.com/features/optimize-lottie)

**Accessibility & UX (HIGH confidence — W3C/NN/g):**
- [WCAG 2.3.3 Animation from Interactions — W3C](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html)
- [C39: Using prefers-reduced-motion — W3C technique](https://www.w3.org/WAI/WCAG22/Techniques/css/C39)
- [Animation and motion — web.dev](https://web.dev/learn/accessibility/motion)
- [Scrolljacking 101 — NN/g](https://www.nngroup.com/articles/scrolljacking-101/)
- [Scrolljacking is Destroying B2B Conversions](https://www.get-started-int.com/en/post/scrolljacking-is-evil-ux-guide)
- [Custom Cursor Accessibility — dbushell](https://dbushell.com/2025/10/27/custom-cursor-accessibility/)

**Core Web Vitals (MEDIUM-HIGH confidence):**
- [Core Web Vitals 2026: INP, LCP & CLS Optimization](https://www.digitalapplied.com/blog/core-web-vitals-2026-inp-lcp-cls-optimization-guide)
- [SEO & Core Web Vitals 2026 Complete Guide](https://www.mewastudio.com/en/blog/seo-core-web-vitals-2026)

**Credibility / case studies (MEDIUM confidence — single-source patterns):**
- [Fake Digital Agency Case Studies: How to Spot & Verify](https://www.siddhify.com/blog-posts/fake-digital-agency-case-studies/)
- [B2B Case Studies for Credibility — FasterCapital](https://fastercapital.com/content/B2B-case-study-marketing--Building-Trust--Leveraging-B2B-Case-Studies-for-Credibility.html)

**Animation library coexistence (HIGH confidence — official + multiple sources):**
- [GSAP vs Framer Motion 2026 — Codolve](https://codolve.com/blog/gsap-vs-framer-motion)
- [Why GSAP but not Framer Motion — GSAP forum](https://gsap.com/community/forums/topic/38826-why-gsap-but-not-framer-motion/)
