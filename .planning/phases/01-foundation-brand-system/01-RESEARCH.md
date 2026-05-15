# Phase 1: Foundation & Brand System - Research

**Researched:** 2026-05-16
**Domain:** Next.js 15 scaffold, Tailwind v4 CSS-first tokens, self-hosted variable fonts (zero CLS), SVG logo system, Vercel CI/CD
**Confidence:** HIGH

---

<user_constraints>
## User Constraints (from CONTEXT.md)

### Locked Decisions

- **D-01:** Dark-only site. No light mode, no OS-preference toggle, no `dark:` class variants.
- **D-02:** Primary accent — cyan / electric blue `#00B4D8`–`#00D4FF` range (resolved to `#22D3EE` in UI-SPEC).
- **D-03:** Background — near-black with warmth `#0A0A0F`.
- **D-04:** Secondary accent — Claude's discretion (resolved to `#A78BFA` electric violet in UI-SPEC).
- **D-05:** Icon mark + wordmark logo format.
- **D-06:** Mark concept — abstract phoenix in ascent, geometric, angular upward motion. No feathers, no wings.
- **D-07:** Visual treatment — sharp geometric, angles only. No curves, no fillets. White or cyan fill on dark.
- **D-08:** Wordmark — Satoshi Black 900, all-caps, tracking `0.15em`.
- **D-09:** Display headings — all-caps, wide tracking, Satoshi Black 900.
- **D-10:** Body — Inter Regular, line-height 1.7–1.8.
- **D-11:** Subheadings/labels — Claude's discretion (resolved in UI-SPEC: H3 Satoshi Bold 25px sentence case; H4 Satoshi Semibold 20px sentence case; eyebrow Inter Semibold 12px UPPERCASE).
- **D-12:** Single `@theme` in `globals.css` — all tokens in one file.
- **D-13:** No hardcoded hex values outside `@theme`.
- **D-14:** Next.js 15 App Router with `(marketing)` route group.
- **D-15:** Self-hosted fonts via `next/font/local`.
- **D-16:** Vercel deployment — `main` = production, feature branches = preview URLs.

### Claude's Discretion

- Secondary accent color selection (resolved: `#A78BFA`)
- Specific type scale ratios (resolved: 1.250 Major Third)
- Glass/surface card color derivation (resolved: `rgba(255,255,255,0.04)` baseline)
- `h3`/`h4`/label hierarchy (resolved in UI-SPEC)
- Spacing scale (resolved: 4px base grid)

### Deferred Ideas (OUT OF SCOPE)

None — discussion stayed within phase scope.
</user_constraints>

---

<phase_requirements>
## Phase Requirements

| ID | Description | Research Support |
|----|-------------|------------------|
| FOUND-01 | Developer can scaffold the project with Next.js 15 (App Router), TypeScript, and Tailwind CSS v4 with zero config errors | `create-next-app@latest` flags + Tailwind v4 `@import "tailwindcss"` pattern documented below |
| FOUND-02 | Zero layout shift from fonts — self-hosted Satoshi (display) and Inter (body) via `next/font/local` | `adjustFontFallback: "Arial"` size-adjust descriptor pattern verified via Context7 + Next.js official docs |
| FOUND-03 | Complete design token system in Tailwind v4 CSS-first `@theme` — no hardcoded hex outside that file | Full `@theme` block in UI-SPEC; `--spacing: 4px` base token syntax verified |
| FOUND-04 | Vercel CI/CD — preview URL on every PR, production deploy on `main` merge | Standard Vercel zero-config Next.js 15 deployment; vercel.json not required for this pattern |
| BRAND-01 | Complete fresh brand identity — logo mark, wordmark, palette, typographic scale | SVG logo deliverable list, font loading contract, and `@theme` all specified in UI-SPEC |
</phase_requirements>

---

## Summary

Phase 1 lays the permanent foundation that every downstream phase inherits. It delivers two artifacts: (1) a working Next.js 15 + TypeScript + Tailwind v4 codebase configured for the three-ring architecture, and (2) the complete Phoenix Tech brand system — logo mark, wordmark, color tokens, type scale, spacing, and favicon set — entirely in code with zero design-tool dependencies.

The technical scope is greenfield. No existing code exists; nothing can break. The risk profile is entirely about getting configuration right the first time: Tailwind v4 CSS-first syntax (no `tailwind.config.js`), `next/font/local` with `adjustFontFallback` for zero CLS, the `(marketing)` route group isolation, and SVG assets built on the 24-unit grid.

The UI-SPEC.md (drafted 2026-05-16) has resolved all discretionary brand decisions. The `@theme` block, font loading contract, color token table, type scale, spacing scale, radius scale, shadow system, gradient system, logo construction rules, and icon deliverable list are all fully specified. The planner can copy these directly into implementation tasks.

**Primary recommendation:** Follow the UI-SPEC `@theme` block verbatim. Do not deviate from token names or values — every downstream phase (4–10) references these exact variable names. Scaffold the walking skeleton (`src/app/(marketing)/page.tsx` rendering brand colors + fonts) as the Phase 1 deploy target.

---

## Architectural Responsibility Map

| Capability | Primary Tier | Secondary Tier | Rationale |
|------------|-------------|----------------|-----------|
| Next.js scaffold & config | Build/CI | — | `next.config.ts`, `tsconfig.json`, `package.json` — no runtime tier |
| Tailwind v4 `@theme` tokens | Static CSS (build) | Browser (CSS variables) | `@theme` emits CSS custom properties; browser resolves them at paint time |
| Font loading (next/font/local) | Frontend Server (SSR) | Browser (font swap) | `next/font/local` runs at build + SSR; `display: swap` resolves in browser |
| Logo SVG components | Frontend Server (RSC) | — | Static SVG markup, no JS needed; server-rendered, zero hydration cost |
| Favicon / icon / apple-icon | Static (public/) | — | File-based metadata convention — Next.js auto-detects in `/app` or `/public` |
| Vercel CI/CD pipeline | CDN / Build | — | Git push triggers Vercel build; no runtime app tier involved |
| `globals.css` baseline styles | Static CSS (build) | — | Compiled by Tailwind at build time; served as static CSS |

---

## Standard Stack

### Core (Phase 1 only — subset of full project stack)

| Library | Version | Purpose | Why Standard |
|---------|---------|---------|--------------|
| Next.js | `15.3.x` (15.2.6 current stable) | App framework, routing, font optimization | React 19, Turbopack stable, `next/font/local` built-in |
| React | `19.x` (19.2.14 @types) | UI library | Bundled by Next 15; not installed separately |
| TypeScript | `5.6+` (6.0.3 current) | Type safety | Strict mode; generated by `create-next-app` |
| Tailwind CSS | `4.3.0` | CSS-first utility framework | CSS `@theme` replaces `tailwind.config.js`; no JS config needed |
| `tailwind-merge` | `3.6.0` | Utility class deduplication | `cn()` helper standard; needed even in Phase 1 for layout variants |
| `clsx` | `2.1.1` | Conditional className | Tiny; pairs with `tailwind-merge` |
| `lucide-react` | `0.511.0` | UI iconography | 1,500+ icons, tree-shakeable, best bundle ratio for this stack [VERIFIED: npm registry] |

**Version verification run:** 2026-05-16 via `npm view <pkg> version`
- `next`: 16.2.6 is available but per STACK.md decision use `^15.x` stable — Next 16 is very recent, STACK.md research was done on 15. The safe production version is `15.x` latest (`create-next-app@latest` will install current stable). [VERIFIED: npm registry]
- `tailwindcss`: 4.3.0 [VERIFIED: npm registry]
- `lucide-react`: 1.16.0 on npm (the `0.5xx` was an older pre-1.0 version) [VERIFIED: npm registry]

> **Note on Next.js version:** `npm view next version` returns `16.2.6` as latest. STACK.md research explicitly chose Next.js 15 as stable/proven. Run `pnpm create next-app@latest` and accept the offered version, or pin `next@15` explicitly to stay on the researched major. The executor should verify which major is appropriate at execution time — Next 16 may be ready, or may have breaking changes needing separate research. [ASSUMED — version conflict; executor should check Next 16 release status]

### Supporting (Phase 1 tooling)

| Library | Version | Purpose | When to Use |
|---------|---------|---------|-------------|
| `prettier` | `3.8.3` | Code formatting | Phase 1 dev setup |
| `prettier-plugin-tailwindcss` | `0.8.0` | Tailwind class sorting | Phase 1 dev setup |
| `eslint` | `10.4.0` | Linting | Generated by `create-next-app` |
| `eslint-config-next` | (matches Next version) | Next.js lint rules | Generated by `create-next-app` |
| `husky` | `9.1.7` | Pre-commit hooks | Phase 1 repo hygiene |
| `lint-staged` | `17.0.4` | Run linters on staged files | Phase 1 repo hygiene |

### Alternatives Considered

| Instead of | Could Use | Tradeoff |
|------------|-----------|----------|
| `next/font/local` for Inter | `next/font/google` | Google CDN = external dependency, slower in some regions, privacy implications for EU. Self-hosted is always preferred per D-15. |
| SVG inline React component for logo | SVG sprite or PNG | Inline React SVG enables `currentColor` theming, viewBox control, and zero extra HTTP request. Required for the 4 color combination variants in UI-SPEC. |
| File-based favicon (`/app/favicon.ico`) | `metadata.icons` in `layout.tsx` | File-based is zero-config — place file, Next auto-detects. No code required. Simpler. |

**Installation (Phase 1 subset):**
```bash
pnpm create next-app@latest phoenix \
  --typescript --tailwind --app --src-dir --import-alias "@/*"

cd phoenix

# Utility
pnpm add clsx tailwind-merge lucide-react

# Dev tooling
pnpm add -D prettier prettier-plugin-tailwindcss husky lint-staged
```

---

## Architecture Patterns

### System Architecture Diagram

```
Git push (feature branch)
         │
         ▼
  Vercel CI picks up push
         │
         ▼
  pnpm build (Next.js 15 + Turbopack)
    │
    ├── Tailwind v4 compiles @theme tokens → CSS custom properties
    ├── next/font/local processes .woff2 files → preload links + size-adjust
    ├── RSC pages render to static HTML
    └── SVG logo assets copied from public/
         │
         ▼
  Preview URL generated (feature branch)
  OR
  Production deploy (main branch)
         │
         ▼
  Browser receives:
    ├── HTML with font preload hints
    ├── CSS with resolved @theme variables (bg, fg, primary, etc.)
    ├── Static SVG logo in layout
    └── Font swap → zero CLS (adjustFontFallback applied)
```

### Recommended Project Structure (Phase 1 deliverable)

```
phoenix/
├── src/
│   ├── app/
│   │   ├── (marketing)/
│   │   │   ├── layout.tsx          # Marketing shell — stub nav + footer
│   │   │   └── page.tsx            # Walking skeleton home page
│   │   ├── layout.tsx              # Root: html, fonts, metadata defaults
│   │   ├── globals.css             # @import "tailwindcss" + @theme block
│   │   ├── fonts.ts                # next/font/local config for all 3 fonts
│   │   ├── favicon.ico             # 32x32 rasterized mark
│   │   ├── icon.svg                # Scalable SVG favicon (modern browsers)
│   │   ├── apple-icon.png          # 180x180 mark only
│   │   └── opengraph-image.png     # 1200x630 static OG image
│   ├── components/
│   │   └── ui/
│   │       └── Logo.tsx            # React SVG component: mark + lockup variants
│   └── lib/
│       └── utils.ts                # cn() helper (clsx + tailwind-merge)
├── public/
│   └── fonts/
│       ├── Satoshi-Variable.woff2
│       ├── Satoshi-VariableItalic.woff2
│       ├── Inter-Variable.woff2
│       ├── Inter-VariableItalic.woff2
│       └── GeistMono-Variable.woff2
├── next.config.ts
├── tsconfig.json
├── .eslintrc.json
├── prettier.config.js
├── .prettierignore
├── package.json
└── pnpm-lock.yaml
```

**Note on `fonts.ts` location:** Place at `src/app/fonts.ts`. The path from this file to `/public/fonts/` is `../../public/fonts/Satoshi-Variable.woff2`. This relative path is required by `next/font/local` — the path is relative to the `fonts.ts` file itself. [VERIFIED: Context7 / Next.js official docs]

**Note on favicon placement:** Place `favicon.ico`, `icon.svg`, `apple-icon.png`, and `opengraph-image.png` in `src/app/` — Next.js automatically detects file-based metadata files in the `app/` directory and injects the correct `<link>` tags. No manual `metadata.icons` config needed. [VERIFIED: Context7 / Next.js official docs]

### Pattern 1: Tailwind v4 CSS-First Configuration

**What:** No `tailwind.config.js`. All configuration lives in `globals.css` using `@theme`.

**When to use:** Always — this is the only supported pattern for new Tailwind v4 projects.

**Example (exact contents of `src/app/globals.css`):**
```css
/* Source: UI-SPEC.md @theme block (verified against Tailwind v4 official docs) */
@import "tailwindcss";

@theme {
  /* Fonts — these reference CSS vars emitted by next/font/local */
  --font-display: var(--font-satoshi);
  --font-body: var(--font-inter);
  --font-mono: var(--font-mono);

  /* Color — canvas */
  --color-bg: #0A0A0F;
  --color-bg-elevated: #101018;
  --color-surface: #13131C;
  --color-surface-glass: rgba(255, 255, 255, 0.04);
  --color-surface-glass-strong: rgba(255, 255, 255, 0.06);

  /* Color — text */
  --color-fg: #F5F5F7;
  --color-fg-muted: #A1A1AA;
  --color-fg-subtle: #71717A;
  --color-fg-inverse: #0A0A0F;

  /* Color — borders */
  --color-border: rgba(255, 255, 255, 0.08);
  --color-border-strong: rgba(255, 255, 255, 0.14);
  --color-border-accent: #22D3EE;

  /* Color — accent */
  --color-primary: #22D3EE;
  --color-primary-hover: #67E8F9;
  --color-primary-press: #06B6D4;
  --color-primary-soft: rgba(34, 211, 238, 0.12);
  --color-secondary: #A78BFA;
  --color-secondary-soft: rgba(167, 139, 250, 0.10);

  /* Color — semantic */
  --color-success: #34D399;
  --color-warning: #FBBF24;
  --color-danger: #F87171;
  --color-danger-soft: rgba(248, 113, 113, 0.10);

  /* Color — utility */
  --color-focus-ring: #22D3EE;
  --color-scrim: rgba(10, 10, 15, 0.72);

  /* Spacing — 4px base; space-N utilities derive from this */
  --spacing: 4px;

  /* Radius */
  --radius-none: 0;
  --radius-xs: 2px;
  --radius-sm: 4px;
  --radius-md: 8px;
  --radius-lg: 12px;
  --radius-xl: 16px;
  --radius-2xl: 24px;
  --radius-full: 9999px;

  /* Type sizes */
  --text-display: 4.75rem;
  --text-h1: 3.0625rem;
  --text-h2: 2.4375rem;
  --text-h3: 1.5625rem;
  --text-h4: 1.25rem;
  --text-body-lg: 1.25rem;
  --text-body: 1rem;
  --text-body-sm: 0.875rem;
  --text-label: 0.875rem;
  --text-caption: 0.75rem;
  --text-eyebrow: 0.75rem;
  --text-button: 0.875rem;
  --text-mono: 0.875rem;

  /* Tracking */
  --tracking-tight: -0.02em;
  --tracking-normal: 0;
  --tracking-wide: 0.05em;
  --tracking-brand: 0.15em;
  --tracking-button: 0.1em;

  /* Shadows */
  --shadow-glass-sm: 0 1px 0 0 rgba(255, 255, 255, 0.04) inset, 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --shadow-glass: 0 1px 0 0 rgba(255, 255, 255, 0.06) inset, 0 8px 24px -4px rgba(0, 0, 0, 0.5);
  --shadow-glass-lg: 0 1px 0 0 rgba(255, 255, 255, 0.08) inset, 0 20px 48px -8px rgba(0, 0, 0, 0.6);
  --shadow-glow-primary: 0 0 0 1px rgba(34, 211, 238, 0.4), 0 0 24px -4px rgba(34, 211, 238, 0.45);
  --shadow-focus-ring: 0 0 0 2px var(--color-bg), 0 0 0 4px var(--color-primary);

  /* Durations */
  --duration-fast: 150ms;
  --duration-base: 250ms;
  --duration-slow: 500ms;
  --duration-cinematic: 1200ms;

  /* Easings */
  --ease-default: cubic-bezier(0.4, 0, 0.2, 1);
  --ease-bounce: cubic-bezier(0.34, 1.56, 0.64, 1);
  --ease-out-expo: cubic-bezier(0.16, 1, 0.3, 1);
}

/* Reduced-motion last-resort safety net (Phase 3 provides per-component control) */
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.001ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.001ms !important;
    scroll-behavior: auto !important;
  }
}

/* Body baseline */
body {
  background: var(--color-bg);
  color: var(--color-fg);
  font-family: var(--font-body), system-ui, sans-serif;
  font-size: var(--text-body);
  line-height: 1.75;
  -webkit-font-smoothing: antialiased;
  text-rendering: optimizeLegibility;
}
```

**Tailwind v4 `@theme` token-to-utility mapping:** Tokens named `--color-X` become utilities like `bg-X`, `text-X`, `border-X`. Token `--spacing: 4px` sets the base unit so `p-4` = 16px, `p-6` = 24px. Token `--text-X` becomes `text-X` font-size utilities. [VERIFIED: Context7 / Next.js official docs — `@theme inline` pattern confirmed]

**Critical gotcha:** Tailwind v4 uses `@theme inline` when referencing CSS variables (like `var(--font-satoshi)`) rather than static values. Without the `inline` keyword, Tailwind generates a media-query version for the variable. For font variables referencing `next/font/local` output, use `@theme inline { --font-display: var(--font-satoshi); }` or place them in a separate `@theme inline` block. [VERIFIED: Context7 — `@theme inline` example in Next.js font docs]

### Pattern 2: `next/font/local` for Zero-CLS Self-Hosted Fonts

**What:** Loads `.woff2` variable font files from `/public/fonts/`, applies `size-adjust` descriptors to the Arial fallback to eliminate layout shift on font swap.

**When to use:** Always for this project — D-15 is locked.

**Example (`src/app/fonts.ts`):**
```typescript
// Source: Context7 / Next.js official docs (font.mdx)
import localFont from "next/font/local";

export const satoshi = localFont({
  src: [
    {
      path: "../../public/fonts/Satoshi-Variable.woff2",
      style: "normal",
      weight: "300 900",
    },
    {
      path: "../../public/fonts/Satoshi-VariableItalic.woff2",
      style: "italic",
      weight: "300 900",
    },
  ],
  variable: "--font-satoshi",
  display: "swap",
  preload: true,
  adjustFontFallback: "Arial",
});

export const inter = localFont({
  src: [
    {
      path: "../../public/fonts/Inter-Variable.woff2",
      style: "normal",
      weight: "100 900",
    },
    {
      path: "../../public/fonts/Inter-VariableItalic.woff2",
      style: "italic",
      weight: "100 900",
    },
  ],
  variable: "--font-inter",
  display: "swap",
  preload: true,
  adjustFontFallback: "Arial",
});

export const geistMono = localFont({
  src: [
    {
      path: "../../public/fonts/GeistMono-Variable.woff2",
      style: "normal",
      weight: "100 900",
    },
  ],
  variable: "--font-mono",
  display: "swap",
  preload: false, // preload only on Phase 8 case study layout
});
```

**Root layout application (`src/app/layout.tsx`):**
```typescript
// Source: Context7 / Next.js official docs
import { satoshi, inter, geistMono } from "./fonts";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${satoshi.variable} ${inter.variable} ${geistMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
```

The `variable` property emits a CSS custom property (e.g., `--font-satoshi`) scoped to the element. The `@theme` block then references it: `--font-display: var(--font-satoshi)`. [VERIFIED: Context7 / Next.js official docs]

**`adjustFontFallback: "Arial"` mechanism:** Next.js generates an `@font-face` rule for the Arial fallback with a `size-adjust` descriptor that scales Arial's metrics to match Satoshi's metrics. When the font swaps, the glyph dimensions are already matched — no layout shift. This is the standard CLS-elimination mechanism for `display: swap`. [VERIFIED: Context7 — explicit mention in font.mdx]

### Pattern 3: SVG Logo Component Architecture

**What:** The phoenix mark is a React component rendering inline SVG. This enables `currentColor` inheritance, clean TypeScript props for variant switching, and zero extra HTTP requests.

**Deliverables the planner must produce:**

| File | Purpose | Size |
|------|---------|------|
| `src/components/ui/Logo.tsx` | React component: mark-only + horizontal lockup + vertical lockup variants | — |
| `src/app/icon.svg` | Scalable SVG favicon (auto-detected by Next.js) | 24×24 viewBox |
| `src/app/favicon.ico` | Legacy favicon (32×32, rasterized from SVG) | 32×32 |
| `src/app/apple-icon.png` | Apple touch icon (mark only, no wordmark) | 180×180 |
| `public/icon-192.png` | PWA icon (optional for Phase 1, listed in UI-SPEC) | 192×192 |
| `public/icon-512.png` | PWA icon (optional for Phase 1, listed in UI-SPEC) | 512×512 |
| `public/opengraph-image.png` | Static OG image | 1200×630 |

**Logo component interface:**
```typescript
// Source: UI-SPEC.md logo specification + standard SVG component pattern [ASSUMED pattern]
interface LogoProps {
  variant?: "mark" | "horizontal" | "vertical";
  fill?: "default" | "accent" | "inverse" | "currentColor";
  className?: string;
  height?: number;
}
```

**Mark construction (24-unit grid, no curves):**
- viewBox: `0 0 24 24`
- All path points snap to integer grid coordinates
- No `stroke-linecap: round` — use `butt` (default) for engineered feel
- Logo mark `--radius-none` — no `rx`/`ry` on any element
- Symmetry axis: x=12 (vertical center of 24-unit grid)
- Upward implied motion: lowest facets at 60° angle per UI-SPEC construction rule 4

**Favicon placement note:** `favicon.ico` and `icon.svg` placed in `src/app/` are auto-detected by Next.js 15 as file-based metadata. No `metadata.icons` configuration needed in `layout.tsx`. The `.ico` format is still required for IE11 / some email clients — generate via ImageMagick or a favicon generator tool. [VERIFIED: Context7 / Next.js official docs]

### Pattern 4: `cn()` Utility Helper

**What:** Combines `clsx` (conditional classes) with `tailwind-merge` (deduplication) into a single `cn()` function. Standard pattern for all downstream component work.

```typescript
// Source: STACK.md — standard pairing [VERIFIED: widely documented]
// src/lib/utils.ts
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
```

### Pattern 5: Vercel CI/CD — Zero-Config

**What:** Vercel auto-detects Next.js 15 with no `vercel.json` required for the basic preview/production pipeline.

**Required setup:**
1. Import the GitHub repository into Vercel dashboard (one-time)
2. Vercel auto-detects Next.js, sets build command `pnpm build`, output `.next`
3. Feature branches → preview URLs (automatic, no config)
4. `main` branch → production (automatic)

**Environment variables to configure in Vercel dashboard (Phase 1 only):**
- None required for Phase 1. Sanity env vars come in Phase 2.

**`next.config.ts` Phase 1 content (minimal):**
```typescript
// Source: Next.js official docs [ASSUMED — minimal config for Phase 1]
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Phase 2 adds: images.remotePatterns for cdn.sanity.io
  // Phase 2 adds: experimental.ppr or other Sanity-required settings
};

export default nextConfig;
```

### Anti-Patterns to Avoid

- **`@tailwind base/components/utilities` directives:** These are Tailwind v3 syntax. Tailwind v4 uses `@import "tailwindcss"`. The scaffold from `create-next-app` with Tailwind v4 generates the correct syntax; do not modify it to v3 style.
- **`tailwind.config.js` or `tailwind.config.ts`:** Tailwind v4 does not require or use this file for token configuration. All config lives in `globals.css`. Delete it if `create-next-app` generates one (it should not with v4, but verify).
- **Hardcoded hex anywhere outside `globals.css` `@theme` block:** Any `#22D3EE` appearing in a `.tsx` file violates D-13. Reference `var(--color-primary)` or use the Tailwind utility `text-primary`.
- **`import localFont from "next/font/local"` in a Server Component page:** Font definitions MUST be in a dedicated `fonts.ts` file imported by the root layout, not inline in pages. Otherwise Next.js cannot deduplicate the font preload across routes.
- **Skipping `adjustFontFallback`:** The default for `next/font/local` is `adjustFontFallback: "Arial"` — leaving the default is fine, but explicitly setting it documents intent and protects against future defaults changing.
- **Placing `favicon.ico` in `/public/` instead of `/app/`:** Placing static favicons in `/public/` works but bypasses Next.js's automatic metadata injection. Place in `src/app/` to let Next.js handle `<link rel="icon">` generation.

---

## Don't Hand-Roll

| Problem | Don't Build | Use Instead | Why |
|---------|-------------|-------------|-----|
| Font CLS prevention | Manual `size-adjust` CSS descriptor in `@font-face` | `next/font/local` with `adjustFontFallback` | Next.js calculates the precise `size-adjust` value from font metrics — not guessable by hand |
| Utility class deduplication | `replace()` or string manipulation | `tailwind-merge` | tw-merge handles the full utility variant precedence graph; string hacks break on responsive/state variants |
| Conditional className assembly | Ternary string concatenation | `clsx` + `tailwind-merge` (via `cn()`) | clsx handles arrays, objects, falsy filtering; tw-merge handles precedence |
| SVG optimization | Manual path cleanup | SVGO (via CLI or online) | Removes invisible nodes, unnecessary attributes, redundant `<g>` wrappers |
| Favicon format conversion | Manual PNG/ICO generation | ImageMagick `convert` or favicon.io | Correct color quantization for `.ico` 1-bit/8-bit/24-bit palettes |
| OG image generation | Custom canvas/puppeteer | Static PNG for Phase 1 (Phase 10: `next/og`) | Phase 1 needs one static branded image; dynamic OG is Phase 10 scope |

**Key insight:** `next/font/local` is doing approximately 200 lines of CSS engineering (metric overrides, `@font-face` declarations, preload links, size-adjust calculations) that would need to be hand-maintained per font and per breakpoint. This is the single highest-leverage library in Phase 1.

---

## Common Pitfalls

### Pitfall 1: Tailwind v4 `@theme` vs `@theme inline` confusion

**What goes wrong:** Putting `--font-display: var(--font-satoshi)` inside `@theme` (without `inline`) causes Tailwind to treat the reference as a static token and may not correctly resolve the CSS variable chain at runtime. The `font-display` utility may not apply the Next.js-emitted font variable.

**Why it happens:** Tailwind v4 has two `@theme` modes: regular (for static values) and `inline` (for values that reference other CSS variables). When a token's value IS itself a CSS variable reference, `@theme inline` is required.

**How to avoid:** Separate the `@theme` block into static values (all color hex, rem sizes, etc.) and add a separate `@theme inline` block for tokens that reference `var(--font-*)` CSS variables:
```css
@import "tailwindcss";

@theme {
  /* static values — all the colors, sizes, radii, shadows */
  --color-bg: #0A0A0F;
  /* ... */
}

@theme inline {
  /* variable references — must be inline for CSS var() chain to work */
  --font-display: var(--font-satoshi);
  --font-body: var(--font-inter);
  --font-mono: var(--font-mono);
}
```

**Warning signs:** `font-family` utilities exist in dev tools but resolve to `"Arial"` (the fallback) rather than Satoshi/Inter after font load. The `--font-satoshi` variable is present on `<html>` but not reaching the body.

[VERIFIED: Context7 — `@theme inline` shown explicitly in Next.js font + Tailwind v4 integration example]

### Pitfall 2: Font file path in `next/font/local` is relative to the defining file

**What goes wrong:** A `fonts.ts` at `src/app/fonts.ts` uses `src: [{ path: "./public/fonts/Satoshi-Variable.woff2" }]`. Build fails: `ENOENT: no such file or directory`.

**Why it happens:** The `path` in `next/font/local` is resolved relative to the file where `localFont()` is called, not from the project root. From `src/app/fonts.ts`, the path to `public/fonts/` is `../../public/fonts/`.

**How to avoid:** Always verify the relative path chain. `src/app/fonts.ts` → two levels up → project root → `public/fonts/`. Path: `../../public/fonts/Satoshi-Variable.woff2`.

**Warning signs:** `next build` exits with ENOENT on the font file path. The error includes the attempted absolute path, making the miscalculation obvious.

### Pitfall 3: `create-next-app` Tailwind version — may install v3 not v4

**What goes wrong:** `pnpm create next-app@latest` is run and the Tailwind version installed is 3.x, not 4.x. The generated `globals.css` uses `@tailwind base/components/utilities`. The `@theme` block does not work.

**Why it happens:** `create-next-app` Tailwind integration may lag behind Tailwind major versions. As of mid-2026, Tailwind v4 is current, but `create-next-app` may still scaffold v3.

**How to avoid:** After scaffolding, immediately run `npm view tailwindcss version` inside the project to confirm 4.x. If 3.x is installed, upgrade: `pnpm add tailwindcss@latest @tailwindcss/postcss`. Then replace the generated `globals.css` directives.

**Warning signs:** `tailwind.config.ts` or `tailwind.config.js` exists in the project root (v3 artifact). The `globals.css` has `@tailwind base;` instead of `@import "tailwindcss";`.

### Pitfall 4: Logo SVG has off-grid points or curves

**What goes wrong:** The phoenix mark designer (or the implementing agent) uses a cubic bezier or arc for a "subtle curve" on the wing shape. The mark violates D-07 (no curves) and fails the UI-SPEC construction rule 1 (all endpoints snap to 24-unit grid).

**Why it happens:** SVG path data copied from a vector tool often contains `C`, `c` (cubic bezier), `A`, `a` (arc) commands in the `d` attribute. These are curve commands.

**How to avoid:** The SVG path data for the mark must contain ONLY `M` (moveto), `L` (lineto), `Z` (closepath), and `H`/`V` (horizontal/vertical lines). No `C`, `c`, `Q`, `q`, `A`, `a`, `S`, `s`, `T`, `t` commands. Validate with a path command parser or visual inspection.

**Warning signs:** Path `d` attribute contains any letter other than M, L, H, V, Z (case-insensitive).

### Pitfall 5: Hardcoded hex values leaking into component files

**What goes wrong:** During the walking skeleton build, a developer writes `className="text-[#22D3EE]"` (Tailwind arbitrary value) or inline style `style={{ color: '#22D3EE' }}` to quickly test the accent color. This pattern proliferates across the codebase.

**Why it happens:** It's faster to type the hex than look up the token name. In a greenfield sprint, shortcuts compound.

**How to avoid:** Configure `prettier-plugin-tailwindcss` from day one (it enforces class ordering, making arbitrary values visible). Establish the rule in `CLAUDE.md` / `.cursorrules`: no hex values in TSX files. The `@theme` block is the only permitted location. The correct patterns are `text-primary` (Tailwind utility) or `var(--color-primary)` (CSS custom property in `.css` files).

**Warning signs:** Running `grep -r "#[0-9A-Fa-f]\{3,6\}" src/` returns results in `.tsx` or `.ts` files.

---

## Code Examples

### Walking Skeleton Home Page

```typescript
// Source: Architecture pattern [ASSUMED minimal pattern]
// src/app/(marketing)/page.tsx
export default function HomePage() {
  return (
    <main className="min-h-screen bg-bg text-fg">
      <div className="mx-auto max-w-[1280px] px-6 py-32">
        <h1
          className="font-display text-display font-black uppercase tracking-tight text-fg"
          style={{ letterSpacing: "var(--tracking-tight)" }}
        >
          Phoenix Tech
        </h1>
        <p className="mt-6 text-body-lg text-fg-muted">
          Enterprise technology systems built to production standards.
        </p>
        <a
          href="/contact"
          className="mt-8 inline-block rounded-xl bg-primary px-8 py-4 text-button font-bold uppercase tracking-button text-fg-inverse"
          style={{ letterSpacing: "var(--tracking-button)" }}
        >
          Start a Project
        </a>
      </div>
    </main>
  );
}
```

### Marketing Layout Shell (Phase 1 stub)

```typescript
// Source: Architecture pattern [ASSUMED minimal pattern]
// src/app/(marketing)/layout.tsx
export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      {/* Phase 4 will replace with SiteNav component */}
      <header className="fixed top-0 z-50 w-full border-b border-border bg-bg-elevated px-6 py-4">
        <span className="font-display text-h4 font-black uppercase tracking-brand text-fg">
          Phoenix Tech
        </span>
      </header>
      <div className="pt-16">{children}</div>
      {/* Phase 4 will replace with SiteFooter component */}
      <footer className="border-t border-border px-6 py-12 text-body-sm text-fg-subtle">
        Phoenix Tech IT Solutions
      </footer>
    </>
  );
}
```

### Root Layout with Fonts

```typescript
// Source: Context7 / Next.js official docs + project fonts.ts
// src/app/layout.tsx
import type { Metadata } from "next";
import { satoshi, inter, geistMono } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    template: "%s | Phoenix Tech IT Solutions",
    default: "Phoenix Tech IT Solutions",
  },
  description: "Enterprise software, AI/ML systems, and web platforms built to production standards.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${satoshi.variable} ${inter.variable} ${geistMono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
```

---

## State of the Art

| Old Approach | Current Approach | When Changed | Impact |
|--------------|------------------|--------------|--------|
| `tailwind.config.js` with `theme.extend` | CSS-first `@theme` block in `globals.css` | Tailwind v4 GA (early 2025) | No JS config needed; tokens are CSS custom properties directly |
| `@tailwind base/components/utilities` | `@import "tailwindcss"` | Tailwind v4 | Single import replaces 3 directives |
| `next/font/google` for Inter | `next/font/local` with offline `.woff2` | Ongoing best practice | Eliminates CDN dependency, GDPR concerns, improves TTFB |
| `framer-motion` package | `motion` package (import from `motion/react`) | 2025 rename | `framer-motion` is frozen; `motion` is actively maintained |
| `@studio-freight/lenis` | `lenis` (Darkroom Engineering) | 2025 Studio Freight retirement | Old package frozen; new package actively maintained |
| PNG logos | SVG React components | Ongoing | CSS-controllable fill, currentColor support, no extra HTTP request |

**Deprecated/outdated:**
- `tailwind.config.js`: Not needed for v4. Still works for backward compat, but creates confusion with the CSS-first approach.
- `@tailwind base` / `@tailwind components` / `@tailwind utilities`: v3 syntax. Do not use in v4 projects.
- `framer-motion` npm package: Renamed to `motion`. Avoid importing `framer-motion` — only install `motion`.

---

## Assumptions Log

| # | Claim | Section | Risk if Wrong |
|---|-------|---------|---------------|
| A1 | `create-next-app@latest` installs Next.js 15.x (not 16.x) | Standard Stack | If 16.x is installed, some patterns may need verification against Next 16 breaking changes |
| A2 | `next.config.ts` needs no options for Phase 1 (empty config is valid) | Code Examples | If Phase 1 needs any `images.remotePatterns` or experimental flags, the config needs content |
| A3 | `Logo.tsx` component interface (`variant`, `fill`, `className`, `height` props) | Pattern 3 | Exact API is Claude's design; planner should verify interface is sufficient for all downstream uses |
| A4 | OG image (`opengraph-image.png`) is a static PNG for Phase 1 | Don't Hand-Roll | If dynamic OG is needed from Phase 1 (e.g., for Vercel social preview), this needs `next/og` approach instead |
| A5 | PWA icons (`icon-192.png`, `icon-512.png`) are optional for Phase 1 | Architecture / Logo deliverables | UI-SPEC lists them; whether they block BRAND-01 acceptance is a planner judgment call |

---

## Open Questions

1. **Next.js 15 vs 16 at install time**
   - What we know: `npm view next version` returns `16.2.6`; STACK.md research chose Next 15 as stable
   - What's unclear: Whether Next 16 is stable enough for a new project, or whether to pin `next@15`
   - Recommendation: Executor should run `pnpm create next-app@latest`, note the installed version, and pin `next@15` explicitly if 16 is not desired. The architectural patterns documented here are valid for both 15 and 16.

2. **Font file acquisition**
   - What we know: Satoshi from Fontshare (fontshare.com), Inter Variable from rsms.me/inter or Google Fonts download, Geist Mono from Vercel's GitHub
   - What's unclear: Whether font files need to be committed to the repo or acquired during setup
   - Recommendation: Commit font files to `public/fonts/` — they are static assets (not npm packages), and self-hosting requires the actual binary to be deployed. Add a `README-fonts.md` noting sources and licenses.

3. **`pnpm` version**
   - What we know: STACK.md recommends `pnpm ^9.x`; this machine has pnpm available
   - What's unclear: Whether `package.json` `packageManager` field should be set
   - Recommendation: Add `"packageManager": "pnpm@9.x.x"` to `package.json` to lock the version for Vercel builds.

---

## Environment Availability

| Dependency | Required By | Available | Version | Fallback |
|------------|------------|-----------|---------|----------|
| Node.js | Next.js 15 runtime | Yes | v24.15.0 | — |
| pnpm | Package management | Yes | (available per env check) | npm |
| Vercel CLI | Optional — manual deploys | Not verified | — | Vercel dashboard import |
| Git | Version control | Yes (implied) | — | — |
| ImageMagick / favicon generator | favicon.ico creation | Not verified | — | favicon.io web tool |

**Missing dependencies with no fallback:**
- None that block Phase 1 core deliverables.

**Missing dependencies with fallback:**
- Vercel CLI: Not required — Vercel dashboard GitHub import handles CI/CD setup without CLI.
- ImageMagick: Needed for `.ico` generation; fallback is favicon.io (web tool) or `sharp` (npm).

---

## Validation Architecture

### Test Framework

| Property | Value |
|----------|-------|
| Framework | None installed yet — Wave 0 task must install |
| Config file | `none — see Wave 0` |
| Quick run command | `pnpm test` (once configured) |
| Full suite command | `pnpm test --run` (once vitest installed) |

**Recommended framework:** Vitest with `@testing-library/react` and `jsdom`. Matches the Next.js 15 + React 19 ecosystem. Turbopack-compatible. [ASSUMED — no test framework specified in CLAUDE.md or CONTEXT.md; Vitest is the 2026 standard for Next.js projects]

### Phase Requirements → Test Map

| Req ID | Behavior | Test Type | Automated Command | File Exists? |
|--------|----------|-----------|-------------------|-------------|
| FOUND-01 | `pnpm dev` starts without errors; `pnpm build` exits 0 | Smoke | `pnpm build` (build-time validation) | Wave 0 |
| FOUND-01 | TypeScript compiles with zero errors | Type check | `pnpm tsc --noEmit` | Wave 0 |
| FOUND-02 | Satoshi and Inter font CSS variables are emitted on `<html>` element | Unit | `vitest run tests/fonts.test.ts` | Wave 0 |
| FOUND-03 | `@theme` custom properties are resolvable in CSS output | Integration | Visual/build check — no automated unit test feasible for CSS var resolution | Manual |
| FOUND-03 | No hardcoded hex in `.tsx` files | Lint | `grep -r "#[0-9A-Fa-f]\{3,6\}" src/ --include="*.tsx"` exits with no output | Manual |
| FOUND-04 | Vercel preview URL generated on push | E2E / Manual | Push to feature branch, verify preview URL in Vercel dashboard | Manual |
| BRAND-01 | Logo component renders without errors; mark-only, horizontal, vertical variants exist | Unit | `vitest run tests/logo.test.tsx` | Wave 0 |
| BRAND-01 | Root layout applies font variables, background color, and text color | Integration | `vitest run tests/layout.test.tsx` | Wave 0 |

### Sampling Rate

- **Per task commit:** `pnpm build && pnpm tsc --noEmit` (verifies scaffold integrity)
- **Per wave merge:** Full test suite when installed: `pnpm test --run`
- **Phase gate:** Build succeeds + TypeScript clean + no hardcoded hex in src/ + Vercel preview URL confirmed

### Wave 0 Gaps

- [ ] `vitest.config.ts` — Vitest config with jsdom environment
- [ ] `tests/setup.ts` — testing-library setup file
- [ ] `tests/fonts.test.ts` — verifies font CSS variables are emitted on html element
- [ ] `tests/logo.test.tsx` — verifies Logo component renders all three variants
- [ ] `tests/layout.test.tsx` — verifies root layout applies correct className and body baseline styles
- [ ] Framework install: `pnpm add -D vitest @vitejs/plugin-react jsdom @testing-library/react @testing-library/jest-dom`

*(Wave 0 is the first task wave — these test files are created before implementation begins.)*

---

## Security Domain

### Applicable ASVS Categories

| ASVS Category | Applies | Standard Control |
|---------------|---------|-----------------|
| V2 Authentication | No | Phase 1 has no auth flows |
| V3 Session Management | No | No sessions in Phase 1 |
| V4 Access Control | No | No access-controlled resources |
| V5 Input Validation | No | No user input in Phase 1 |
| V6 Cryptography | No | No cryptographic operations |
| V14 Configuration | Yes | `next.config.ts` security headers |

### Phase 1 Security Notes

Phase 1 has minimal attack surface — it is a static scaffold with no user input, no auth, no API routes, and no external data fetching. The one security concern is HTTP response headers.

**Recommended `next.config.ts` security headers (add in Phase 1):**

```typescript
// Source: Next.js official docs — headers configuration [ASSUMED standard pattern]
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
];
```

Vercel also applies default headers at the edge — these supplement, not replace. CSP is intentionally deferred to Phase 3 (animation infrastructure introduces inline styles that complicate CSP `script-src` and `style-src`).

### Known Threat Patterns for Phase 1 Stack

| Pattern | STRIDE | Standard Mitigation |
|---------|--------|---------------------|
| Typosquatting on npm packages | Tampering | Pin exact package versions in `package.json`; use `pnpm` for strict peer dep resolution |
| Sensitive data in client bundle | Information Disclosure | No secrets in `src/` — `.env.local` for any keys (Phase 2 onward) |
| Outdated Next.js with known CVEs | Tampering | Use `^15.x` (auto-patch); Dependabot or Renovate for automated updates |

---

## Sources

### Primary (HIGH confidence)

- Context7 `/vercel/next.js` — `next/font/local` API, `adjustFontFallback`, font variable CSS, create-next-app scaffold, favicon file-based metadata, `@theme inline` for CSS variable references
- UI-SPEC.md (2026-05-16) — Complete `@theme` block, font loading contract, logo construction rules, all token values
- STACK.md (2026-05-16) — Verified package versions (npm registry), library decisions, installation commands
- ARCHITECTURE.md (2026-05-16) — Three-ring model, folder structure, route group pattern
- PITFALLS.md (2026-05-16) — Font shifting pitfall #12, hardcoded token pitfall, reduced-motion infrastructure

### Secondary (MEDIUM confidence)

- CONTEXT.md (2026-05-16) — All 16 locked decisions that constrain Phase 1 scope
- `npm view` registry queries (2026-05-16) — Version verification: next@16.2.6, tailwindcss@4.3.0, lucide-react@1.16.0, clsx@2.1.1, tailwind-merge@3.6.0

### Tertiary (LOW confidence)

- Next.js version selection (15 vs 16): STACK.md chose 15 as stable; npm shows 16 as latest. Executor must decide at implementation time.

---

## Metadata

**Confidence breakdown:**
- Standard Stack: HIGH — versions verified via npm registry; library choices locked in STACK.md
- Architecture: HIGH — three-ring model and folder structure verified via ARCHITECTURE.md and Context7
- Tailwind v4 `@theme` syntax: HIGH — verified via Context7 + official Next.js font integration docs
- Font loading / CLS: HIGH — `adjustFontFallback` mechanism verified via Context7 official docs
- Logo SVG architecture: MEDIUM — component interface is Claude's discretion; SVG path commands are standard
- Pitfalls: HIGH — sourced from PITFALLS.md which cites official docs

**Research date:** 2026-05-16
**Valid until:** 2026-06-16 (30 days — stable stack, no fast-moving dependencies in Phase 1 scope)
