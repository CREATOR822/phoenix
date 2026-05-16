# Phase 2: Sanity CMS Layer - Pattern Map

**Mapped:** 2026-05-16
**Files analyzed:** 19 new/modified files
**Analogs found:** 12 / 19 (7 have no direct codebase analog — use RESEARCH.md patterns)

---

## File Classification

| New/Modified File | Role | Data Flow | Closest Analog | Match Quality |
|-------------------|------|-----------|----------------|---------------|
| `src/sanity/lib/client.ts` | config/utility | request-response | `src/lib/utils.ts` (singleton export pattern) | partial (same singleton export structure) |
| `src/sanity/lib/live.ts` | config/utility | request-response | `src/lib/utils.ts` (named export factory) | partial |
| `src/sanity/schemaTypes/index.ts` | config | - | `src/lib/utils.ts` (barrel export) | partial |
| `src/sanity/schemaTypes/caseStudy.ts` | model/config | - | none | no analog |
| `src/sanity/schemaTypes/service.ts` | model/config | - | none | no analog |
| `src/sanity/schemaTypes/teamBio.ts` | model/config | - | none | no analog |
| `src/sanity/schemaTypes/testimonial.ts` | model/config | - | none | no analog |
| `src/sanity/types.ts` | model | - | none (generated output) | no analog |
| `src/sanity/queries.ts` | utility | request-response | none | no analog |
| `sanity.config.ts` | config | - | `next.config.ts` (top-level config export) | partial |
| `sanity.cli.ts` | config | - | `next.config.ts` (top-level config export) | partial |
| `src/app/studio/[[...tool]]/page.tsx` | component | request-response | `src/app/(marketing)/page.tsx` (page component) | role-match |
| `src/app/api/draft-mode/enable/route.ts` | route handler | request-response | none | no analog |
| `src/app/api/draft-mode/disable/route.ts` | route handler | request-response | none | no analog |
| `src/app/api/revalidate/route.ts` | route handler | request-response | none | no analog |
| `src/app/layout.tsx` | component | request-response | `src/app/layout.tsx` (self — modification) | exact |
| `src/app/(marketing)/page.tsx` | component | request-response | `src/app/(marketing)/page.tsx` (self — modification) | exact |
| `next.config.ts` | config | - | `next.config.ts` (self — modification) | exact |
| `tests/__mocks__/next-sanity.ts` | test mock | - | `tests/__mocks__/next-font-local.ts` | role-match |
| `tests/__mocks__/next-cache.ts` | test mock | - | `tests/__mocks__/next-font-local.ts` | role-match |
| `tests/sanity/client.test.ts` | test | - | `tests/fonts.test.ts` | role-match |
| `tests/sanity/draft-mode.test.ts` | test | - | `tests/layout.test.tsx` | role-match |
| `tests/api/revalidate.test.ts` | test | - | `tests/logo.test.tsx` | role-match |

---

## Pattern Assignments

### `src/sanity/lib/client.ts` (config/utility, singleton export)

**Analog:** `src/lib/utils.ts` — same singleton export convention; no dependencies on framework internals.

**Imports pattern** (`src/lib/utils.ts` lines 1-2):
```typescript
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
```
Copy convention: named imports from a single package, type-only imports with `type` keyword.

**Core singleton pattern** (`src/lib/utils.ts` lines 4-6):
```typescript
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
```
Convention: named export, not default export, for utilities. Apply the same convention to `client` — use `export const client = createClient(...)`.

**Pattern from RESEARCH.md** (Pattern 1 — use verbatim):
```typescript
// src/sanity/lib/client.ts
import { createClient } from 'next-sanity'

export const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET!,
  apiVersion: process.env.NEXT_PUBLIC_SANITY_API_VERSION ?? '2025-01-01',
  useCdn: true,
  perspective: 'published',
  stega: {
    enabled: true,
    studioUrl: '/studio',
  },
})
```

---

### `src/sanity/lib/live.ts` (config/utility, named factory exports)

**Analog:** `src/lib/utils.ts` — same file-as-module-of-named-exports pattern.

**Pattern from RESEARCH.md** (Pattern 2 — use verbatim):
```typescript
// src/sanity/lib/live.ts
import { defineLive } from 'next-sanity/live'
import { client } from './client'

const token = process.env.SANITY_API_READ_TOKEN!

export const { sanityFetch, SanityLive } = defineLive({
  client,
  serverToken: token,
  browserToken: token,
  stega: true,
})
```

---

### `src/sanity/schemaTypes/index.ts` (config, barrel export)

**Analog:** `src/lib/utils.ts` — convention for a utility barrel: named exports, no default export.

**Core barrel pattern** — copy this structure:
```typescript
// src/sanity/schemaTypes/index.ts
import { caseStudySchema } from './caseStudy'
import { serviceSchema } from './service'
import { teamBioSchema } from './teamBio'
import { testimonialSchema } from './testimonial'

export const schemaTypes = [
  caseStudySchema,
  serviceSchema,
  teamBioSchema,
  testimonialSchema,
]
```

---

### `src/sanity/schemaTypes/caseStudy.ts` (model, CRUD)

**Analog:** None in codebase. Use RESEARCH.md Pattern 9 + Pattern 10 verbatim.

**Core schema pattern** (RESEARCH.md Pattern 9, lines 416-458):
```typescript
// src/sanity/schemaTypes/caseStudy.ts
import { defineType, defineField, defineArrayMember } from 'sanity'

export const caseStudySchema = defineType({
  name: 'caseStudy',
  title: 'Case Study',
  type: 'document',
  fields: [
    defineField({ name: 'title', type: 'string', validation: Rule => Rule.required() }),
    defineField({
      name: 'slug',
      type: 'slug',
      options: { source: 'title', maxLength: 96 },
      validation: Rule => Rule.required(),
    }),
    defineField({ name: 'industry', type: 'string', validation: Rule => Rule.required() }),
    defineField({ name: 'roleAttribution', type: 'string' }),
    defineField({ name: 'heroMetric', type: 'string' }),
    defineField({
      name: 'challenge',
      type: 'array',
      of: [defineArrayMember({ type: 'block' })],
    }),
    defineField({
      name: 'solution',
      type: 'array',
      of: [defineArrayMember({ type: 'block' })],
    }),
    defineField({
      name: 'techStack',
      type: 'array',
      of: [defineArrayMember({ type: 'string' })],
    }),
    defineField({
      name: 'measurableResults',
      type: 'array',
      of: [defineArrayMember({ type: 'string' })],
    }),
    defineField({ name: 'publishedDate', type: 'date' }),
  ],
})
```

---

### `src/sanity/schemaTypes/service.ts` (model, CRUD)

**Analog:** None in codebase. Copy the `defineType` + `defineField` pattern from `caseStudy.ts` above.

Fields per D-04: title, slug, tagline, description (Portable Text), capabilities (array of strings), process steps (array of objects with title + description), outcomes (array of strings).

**Process steps sub-object pattern** — use `defineArrayMember` with `type: 'object'`:
```typescript
defineField({
  name: 'processSteps',
  type: 'array',
  of: [
    defineArrayMember({
      type: 'object',
      fields: [
        defineField({ name: 'title', type: 'string', validation: Rule => Rule.required() }),
        defineField({ name: 'description', type: 'text' }),
      ],
    }),
  ],
}),
```

---

### `src/sanity/schemaTypes/teamBio.ts` (model, CRUD)

**Analog:** None in codebase. Copy `defineType` + `defineField` pattern from `caseStudy.ts`. Add image field from RESEARCH.md Pattern 10.

**Image with alt pattern** (RESEARCH.md Pattern 10):
```typescript
defineField({
  name: 'photo',
  title: 'Photo',
  type: 'image',
  options: {
    hotspot: true,
    metadata: ['lqip', 'palette'],
  },
  fields: [
    defineField({
      name: 'alt',
      type: 'string',
      title: 'Alternative text',
      validation: Rule => Rule.required(),
    }),
  ],
}),
```

Fields per D-04: name, role, short bio (string or text), photo (image with alt).

---

### `src/sanity/schemaTypes/testimonial.ts` (model, CRUD)

**Analog:** None in codebase. Copy `defineType` + `defineField` pattern from `caseStudy.ts`.

Fields per D-04: quote (text), attributedRole (string), attributedIndustry (string). No real names or logos.

---

### `src/sanity/types.ts` (generated output)

**Analog:** None — this file is written by `sanity typegen generate`, not by a human. Do not hand-author. Commit the generated output. The planner must schedule the typegen run after schemas are written.

---

### `src/sanity/queries.ts` (utility, request-response)

**Analog:** None in codebase. Use `defineQuery` from `next-sanity` per RESEARCH.md Pattern 8.

**Core query pattern** (RESEARCH.md Pattern 8):
```typescript
// src/sanity/queries.ts
import { defineQuery } from 'next-sanity'

export const caseStudiesQuery = defineQuery(`*[_type == "caseStudy"] | order(publishedDate desc) {
  _id,
  title,
  "slug": slug.current,
  industry,
  heroMetric,
  publishedDate,
}`)

export const servicesQuery = defineQuery(`*[_type == "service"] | order(_createdAt asc) {
  _id,
  title,
  "slug": slug.current,
  tagline,
  capabilities,
}`)

export const teamQuery = defineQuery(`*[_type == "teamBio"] | order(name asc) {
  _id,
  name,
  role,
  shortBio,
  photo,
}`)

export const testimonialsQuery = defineQuery(`*[_type == "testimonial"] {
  _id,
  quote,
  attributedRole,
  attributedIndustry,
}`)

// Homepage probe query — used by Phase 1 skeleton page to prove Sanity fetch
export const homepageProbeQuery = defineQuery(`*[_type == "caseStudy"][0]{
  _id,
  title,
  "slug": slug.current,
  industry,
  heroMetric,
}`)
```

**Cache tag convention** — pair each query with `unstable_cache` tags at the call site:
- `caseStudiesQuery` → tag `'case-studies'`
- `servicesQuery` → tag `'services'`
- `teamQuery` → tag `'team'`
- `testimonialsQuery` → tag `'testimonials'`

---

### `sanity.config.ts` (config, client-side)

**Analog:** `next.config.ts` — same top-level default export of a config object. Key difference: must begin with `'use client'`.

**next.config.ts pattern** (lines 1-15 — the default export shape):
```typescript
import type { NextConfig } from 'next';
// ... define config object ...
const nextConfig: NextConfig = { ... };
export default nextConfig;
```

**Full pattern from RESEARCH.md** (Pattern 4 — use verbatim):
```typescript
// sanity.config.ts
'use client'  // REQUIRED — first line, no exceptions

import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import { presentationTool } from 'sanity/presentation'
import { schemaTypes } from './src/sanity/schemaTypes'

export default defineConfig({
  name: 'default',
  title: 'Phoenix Tech',
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET!,
  basePath: '/studio',
  plugins: [
    structureTool(),
    presentationTool({
      previewUrl: {
        initial: process.env.SANITY_STUDIO_PREVIEW_URL ?? 'http://localhost:3000',
        previewMode: {
          enable: '/api/draft-mode/enable',
          disable: '/api/draft-mode/disable',
        },
      },
      allowOrigins: [
        'http://localhost:3000',
        process.env.SANITY_STUDIO_PREVIEW_URL ?? '',
      ].filter(Boolean) as string[],
    }),
  ],
  schema: {
    types: schemaTypes,
  },
})
```

---

### `sanity.cli.ts` (config, build-time)

**Analog:** `next.config.ts` — same top-level default export pattern.

**Pattern from RESEARCH.md** (Pattern 11 — use verbatim):
```typescript
// sanity.cli.ts
import { defineCliConfig } from 'sanity/cli'

export default defineCliConfig({
  api: {
    projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
    dataset: process.env.NEXT_PUBLIC_SANITY_DATASET!,
  },
  typegen: {
    path: './src/**/*.{ts,tsx}',
    generates: './src/sanity/types.ts',
    overloadClientMethods: true,
  },
})
```

---

### `src/app/studio/[[...tool]]/page.tsx` (component, request-response)

**Analog:** `src/app/(marketing)/page.tsx` — same page component shape: default export function, no props other than route params.

**page.tsx conventions** (`src/app/(marketing)/page.tsx` lines 1-3):
```typescript
// No 'use client' — page components are Server Components by default
import { Logo } from '@/components/brand/Logo';

export default function HomePage() {
```

**Studio page pattern** (RESEARCH.md Pattern 3 — use verbatim):
```typescript
// src/app/studio/[[...tool]]/page.tsx
import { NextStudio } from 'next-sanity/studio'
import config from '../../../../sanity.config'

export const dynamic = 'force-dynamic'
export { metadata, viewport } from 'next-sanity/studio'

export default function StudioPage() {
  return <NextStudio config={config} />
}
```

Note: relative import `'../../../../sanity.config'` — 4 levels up from `src/app/studio/[[...tool]]/`. Verify depth before copy.

---

### `src/app/api/draft-mode/enable/route.ts` (route handler, request-response)

**Analog:** None in codebase (no API routes yet). Use RESEARCH.md Pattern 5 verbatim.

**Pattern from RESEARCH.md** (Pattern 5):
```typescript
// src/app/api/draft-mode/enable/route.ts
import { defineEnableDraftMode } from 'next-sanity/draft-mode'
import { client } from '@/sanity/lib/client'

export const { GET } = defineEnableDraftMode({
  client: client.withConfig({
    token: process.env.SANITY_API_READ_TOKEN,
  }),
})
```

Note: `@/sanity/lib/client` — the `@` alias resolves to `src/` per `vitest.config.ts` line 13 (`'@': path.resolve(__dirname, './src')`). Use consistently.

---

### `src/app/api/draft-mode/disable/route.ts` (route handler, request-response)

**Analog:** None in codebase. Use RESEARCH.md Code Examples section verbatim.

**Pattern from RESEARCH.md** (Code Examples — Disable Draft Mode):
```typescript
// src/app/api/draft-mode/disable/route.ts
import { draftMode } from 'next/headers'
import { NextResponse } from 'next/server'

export async function GET() {
  ;(await draftMode()).disable()
  return NextResponse.redirect(new URL('/', process.env.NEXT_PUBLIC_URL ?? 'http://localhost:3000'))
}
```

---

### `src/app/api/revalidate/route.ts` (route handler, request-response)

**Analog:** None in codebase. Use RESEARCH.md Pattern 6 verbatim.

**Pattern from RESEARCH.md** (Pattern 6):
```typescript
// src/app/api/revalidate/route.ts
import { parseBody } from 'next-sanity/webhook'
import { revalidateTag } from 'next/cache'
import type { NextRequest } from 'next/server'

type WebhookPayload = { _type: string; _id: string }

const TAG_MAP: Record<string, string> = {
  caseStudy:   'case-studies',
  service:     'services',
  teamBio:     'team',
  testimonial: 'testimonials',
}

export async function POST(req: NextRequest) {
  try {
    const { body, isValidSignature } = await parseBody<WebhookPayload>(
      req,
      process.env.SANITY_REVALIDATE_SECRET,
    )
    if (isValidSignature === false) {
      return new Response('Invalid signature', { status: 401 })
    }
    if (!body?._type) {
      return new Response('Bad request', { status: 400 })
    }
    const tag = TAG_MAP[body._type]
    if (tag) {
      revalidateTag(tag)
    }
    return Response.json({ revalidated: true, type: body._type, tag })
  } catch (err) {
    console.error(err)
    return new Response('Internal server error', { status: 500 })
  }
}
```

Critical: Never call `req.json()` or `req.text()` before `parseBody` — this consumes the stream and breaks HMAC validation (RESEARCH.md Pitfall 7).

---

### `src/app/layout.tsx` (component — modification, request-response)

**Analog:** `src/app/layout.tsx` itself (lines 1-27) — this is a modification of the existing file.

**Existing file** (`src/app/layout.tsx` lines 1-27):
```typescript
import type { Metadata } from 'next';
import { satoshi, inter, geistMono } from './fonts';
import './globals.css';

export const metadata: Metadata = {
  title: {
    template: '%s | Phoenix Tech IT Solutions',
    default: 'Phoenix Tech IT Solutions',
  },
  description:
    'Enterprise software, AI/ML systems, and web platforms built to production standards.',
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

**Target modification** — add `draftMode`, `VisualEditing`, `SanityLive`. Convert to `async` function. Pattern from RESEARCH.md Pattern 7:
```typescript
// ADD these imports after existing imports:
import { draftMode } from 'next/headers'
import { VisualEditing } from 'next-sanity/visual-editing'
import { SanityLive } from '@/sanity/lib/live'

// CHANGE: RootLayout to async, add draft mode check in body:
export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const { isEnabled } = await draftMode()
  return (
    <html lang="en" className={`${satoshi.variable} ${inter.variable} ${geistMono.variable}`}>
      <body>
        {children}
        <SanityLive />
        {isEnabled && <VisualEditing zIndex={1000} />}
      </body>
    </html>
  )
}
```

Keep existing `metadata` export unchanged.

---

### `src/app/(marketing)/page.tsx` (component — modification, request-response)

**Analog:** `src/app/(marketing)/page.tsx` itself (lines 1-86) — modification of the existing file.

**Existing pattern to preserve:** All existing JSX and inline styles (lines 3-86) remain. Only add Sanity data fetch at the top.

**Addition pattern** (RESEARCH.md Pattern 8):
```typescript
// ADD at top of file (before existing imports):
import { defineQuery } from 'next-sanity'
import { sanityFetch } from '@/sanity/lib/live'

// ADD before the component function:
const homepageProbeQuery = defineQuery(`*[_type == "caseStudy"][0]{
  _id,
  title,
  "slug": slug.current,
  industry,
  heroMetric,
}`)

export const revalidate = 60  // D-08: ISR fallback

// MODIFY: make component async, fetch data (data used only to prove mechanism)
export default async function HomePage() {
  const { data } = await sanityFetch({ query: homepageProbeQuery })
  // existing JSX unchanged...
}
```

The `homepageProbeQuery` call should be at the top of the component body. The fetched `data` can be rendered as a minimal `<pre>` debug block or simply used in a conditional — the goal is proving the round-trip works (D-06), not building UI.

---

### `next.config.ts` (config — modification)

**Analog:** `next.config.ts` itself (lines 1-15) — modification to scope `X-Frame-Options` header away from `/studio`.

**Existing file** (`next.config.ts` lines 1-15):
```typescript
import type { NextConfig } from 'next';

const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
];

const nextConfig: NextConfig = {
  async headers() {
    return [{ source: '/(.*)', headers: securityHeaders }];
  },
};

export default nextConfig;
```

**Target change** — one-line diff. Change `source: '/(.*)'` to `source: '/((?!studio).*)'`. RESEARCH.md Pitfall 1:
```typescript
// next.config.ts — ONLY change: source pattern on line 11
async headers() {
  return [{ source: '/((?!studio).*)', headers: securityHeaders }];
},
```

No other changes to this file in Phase 2.

---

### `tests/__mocks__/next-sanity.ts` (test mock)

**Analog:** `tests/__mocks__/next-font-local.ts` (lines 1-29) — exact structural match. Same pattern: TypeScript interface definitions followed by a default or named export that returns controlled stub values.

**Mock file conventions** (`tests/__mocks__/next-font-local.ts` lines 1-29):
```typescript
/**
 * Mock for next/font/local in Vitest test environment.
 * [explanation of why the real module can't run in jsdom]
 */
interface LocalFontOptions { ... }
interface FontResult { ... }

export default function localFont(options: LocalFontOptions): FontResult {
  // return minimal stub with controlled, testable values
}
```

**Target pattern for `next-sanity.ts`**:
```typescript
/**
 * Mock for next-sanity in Vitest test environment.
 * next-sanity's createClient requires real Sanity project credentials and
 * makes HTTP requests. In unit tests, we mock it to return a controllable stub.
 */
import { vi } from 'vitest'

export const createClient = vi.fn(() => ({
  fetch: vi.fn(),
  withConfig: vi.fn().mockReturnThis(),
}))

export const defineQuery = vi.fn((query: string) => query)

export const defineLive = vi.fn(() => ({
  sanityFetch: vi.fn(),
  SanityLive: vi.fn(),
}))

// parseBody mock — return valid signature by default; tests override per case
export const parseBody = vi.fn()
```

Note: vitest.config.ts already resolves module aliases via `resolve.alias`. Add `'next-sanity'` to the alias map pointing to this file, or use the `__mocks__` directory convention if Vitest is configured to pick it up automatically. Check whether manual alias registration is needed (the existing `next/font/local` mock is registered in `vitest.config.ts` line 17 via alias — copy that pattern).

---

### `tests/__mocks__/next-cache.ts` (test mock)

**Analog:** `tests/__mocks__/next-font-local.ts` — same mock file convention.

**Target pattern**:
```typescript
/**
 * Mock for next/cache in Vitest test environment.
 * revalidateTag is a Next.js server-only function not available in jsdom.
 */
import { vi } from 'vitest'

export const revalidateTag = vi.fn()
export const unstable_cache = vi.fn((fn: Function) => fn)
```

Register in `vitest.config.ts` resolve.alias: `'next/cache': path.resolve(__dirname, './tests/__mocks__/next-cache.ts')`.

---

### `tests/sanity/client.test.ts` (test, unit)

**Analog:** `tests/fonts.test.ts` (lines 1-17) — same pattern: `describe` + `it` + `expect`, testing a configuration module by importing it and asserting property values.

**Test file conventions** (`tests/fonts.test.ts` lines 1-17):
```typescript
import { describe, it, expect } from 'vitest';
import { satoshi, inter, geistMono } from '@/app/fonts';

describe('Font configuration', () => {
  it('satoshi emits --font-satoshi CSS variable', () => {
    expect(satoshi.variable).toBe('--font-satoshi');
  });
  // ...
});
```

**Target structure**:
```typescript
import { describe, it, expect, beforeEach, vi } from 'vitest'
import { createClient } from 'next-sanity'

describe('Sanity client configuration', () => {
  it('uses NEXT_PUBLIC_SANITY_DATASET env var as dataset', () => {
    // Set env var, re-import client, assert createClient was called with correct dataset
  })
  it('uses NEXT_PUBLIC_SANITY_PROJECT_ID env var as projectId', () => {
    // Assert createClient called with correct projectId
  })
  it('sets studioUrl to /studio in stega config', () => {
    // Assert stega.studioUrl is '/studio'
  })
})
```

Since `createClient` is mocked via `tests/__mocks__/next-sanity.ts`, tests verify the arguments passed to the mock.

---

### `tests/sanity/draft-mode.test.ts` (test, unit)

**Analog:** `tests/layout.test.tsx` (lines 1-21) — same pattern: testing a layout-level behavior with mocked Next.js internals, using `describe` + `it` with pragmatic smoke-test assertions.

**layout.test.tsx conventions** (`tests/layout.test.tsx` lines 1-21):
```typescript
import { describe, it, expect } from 'vitest';
import { render } from '@testing-library/react';
import RootLayout from '@/app/layout';

describe('Root layout', () => {
  it('renders html element with all three font variables in className', () => {
    const { container } = render(<RootLayout><div>test</div></RootLayout>);
    // ...
  });
});
```

**Target structure** — test the disable route logic and `draftMode()` mock behavior:
```typescript
import { describe, it, expect, vi } from 'vitest'

// Mock next/headers draftMode
vi.mock('next/headers', () => ({
  draftMode: vi.fn(() => Promise.resolve({ isEnabled: false, enable: vi.fn(), disable: vi.fn() })),
}))

describe('Draft mode API routes', () => {
  it('disable route calls draftMode().disable()', async () => { ... })
  it('disable route redirects to /', async () => { ... })
})
```

---

### `tests/api/revalidate.test.ts` (test, unit)

**Analog:** `tests/logo.test.tsx` (lines 1-36) — same pattern: component/module behavior tests with multiple `it` blocks per behavior variant (invalid signature, valid signature, unknown type, etc.).

**logo.test.tsx conventions** (`tests/logo.test.tsx` lines 1-36):
```typescript
import { describe, it, expect } from 'vitest';
import { render } from '@testing-library/react';
import { Logo } from '@/components/brand/Logo';

describe('Logo component', () => {
  it('renders mark variant without errors', () => { ... });
  it('renders horizontal variant without errors', () => { ... });
  // one it() per behavior assertion
});
```

**Target structure** — test the three route behaviors:
```typescript
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { revalidateTag } from 'next/cache'
import { parseBody } from 'next-sanity/webhook'

// Import the route handler
import { POST } from '@/app/api/revalidate/route'

describe('POST /api/revalidate', () => {
  beforeEach(() => { vi.clearAllMocks() })

  it('returns 401 when signature is invalid', async () => {
    vi.mocked(parseBody).mockResolvedValueOnce({ body: null, isValidSignature: false })
    const res = await POST(mockRequest())
    expect(res.status).toBe(401)
  })

  it('returns 400 when body has no _type', async () => {
    vi.mocked(parseBody).mockResolvedValueOnce({ body: {}, isValidSignature: true })
    const res = await POST(mockRequest())
    expect(res.status).toBe(400)
  })

  it('calls revalidateTag("case-studies") for caseStudy type', async () => {
    vi.mocked(parseBody).mockResolvedValueOnce({
      body: { _type: 'caseStudy', _id: 'abc' },
      isValidSignature: true,
    })
    await POST(mockRequest())
    expect(revalidateTag).toHaveBeenCalledWith('case-studies')
  })

  it('returns JSON with revalidated: true on success', async () => { ... })
})
```

---

## Shared Patterns

### TypeScript Import Style
**Source:** `src/lib/utils.ts` line 1, `src/components/brand/Logo.tsx` line 1, `tests/fonts.test.ts` line 1
**Apply to:** All new files
- Use `import type` for type-only imports (TypeScript strict mode)
- Use path alias `@/` for `src/`-rooted imports (registered in `vitest.config.ts` line 13)
- Named exports preferred over default exports for utilities and schema objects; default exports for page components and config files (matching Next.js and Sanity conventions)

### Environment Variable Access
**Source:** RESEARCH.md Pattern 1, Pattern 11
**Apply to:** `client.ts`, `sanity.config.ts`, `sanity.cli.ts`, all API routes
```typescript
// Non-null assertion for required env vars — matches TypeScript strict mode
process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!
process.env.SANITY_API_READ_TOKEN!
// Nullish coalesce for optional vars with fallback
process.env.SANITY_STUDIO_PREVIEW_URL ?? 'http://localhost:3000'
```

### Error Handling in Route Handlers
**Source:** RESEARCH.md Pattern 6 (lines 338-359)
**Apply to:** `revalidate/route.ts`, `draft-mode/enable/route.ts`, `draft-mode/disable/route.ts`
```typescript
// try/catch wrapping full handler body
// Return typed Response objects (not NextResponse) for route handlers
// Log errors with console.error(err) before returning 500
return new Response('Message', { status: NNN })
return Response.json({ ... })
```

### Vitest Mock Registration
**Source:** `vitest.config.ts` lines 15-18
**Apply to:** `tests/__mocks__/next-sanity.ts`, `tests/__mocks__/next-cache.ts`
```typescript
// vitest.config.ts resolve.alias — register each mock by module name:
'next/font/local': path.resolve(__dirname, './tests/__mocks__/next-font-local.ts'),
// Add:
'next-sanity': path.resolve(__dirname, './tests/__mocks__/next-sanity.ts'),
'next/cache': path.resolve(__dirname, './tests/__mocks__/next-cache.ts'),
```

### CSS Custom Properties (do not change)
**Source:** `src/app/(marketing)/page.tsx` lines 6, 9, 12, etc.
**Apply to:** Any custom Studio UI components (if added in Phase 2)
```typescript
// Always reference tokens via CSS custom properties, never hardcoded hex
backgroundColor: 'var(--color-bg)'
color: 'var(--color-primary)'
fontFamily: 'var(--font-satoshi), sans-serif'
```

---

## No Analog Found

Files with no close codebase match — planner must use RESEARCH.md patterns directly:

| File | Role | Data Flow | Reason |
|------|------|-----------|--------|
| `src/sanity/schemaTypes/caseStudy.ts` | model | CRUD | No schema files exist; use RESEARCH.md Pattern 9 |
| `src/sanity/schemaTypes/service.ts` | model | CRUD | No schema files exist; derive from caseStudy pattern |
| `src/sanity/schemaTypes/teamBio.ts` | model | CRUD | No schema files exist; derive from caseStudy + Pattern 10 |
| `src/sanity/schemaTypes/testimonial.ts` | model | CRUD | No schema files exist; derive from caseStudy pattern |
| `src/sanity/types.ts` | generated | - | CLI output; not authored by hand |
| `src/app/api/draft-mode/enable/route.ts` | route handler | request-response | No API routes exist; use RESEARCH.md Pattern 5 |
| `src/app/api/draft-mode/disable/route.ts` | route handler | request-response | No API routes exist; use RESEARCH.md Code Examples |

---

## Metadata

**Analog search scope:** `/Users/creator/phoenix/src/`, `/Users/creator/phoenix/tests/`, `/Users/creator/phoenix/*.{ts,tsx}`
**Files scanned:** 11 (all Phase 1 output files)
**Pattern extraction date:** 2026-05-16
