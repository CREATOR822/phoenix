/**
 * Type overrides for test environment.
 * These declarations allow Wave 0 test stubs to compile with pnpm tsc --noEmit
 * while using Vitest's module alias mocks at runtime.
 */

// next-sanity mock exports parseBody (aliased to tests/__mocks__/next-sanity.ts by vitest.config.ts)
declare module 'next-sanity' {
  import { Mock } from 'vitest'
  export const parseBody: Mock
  export const createClient: Mock
  export const defineQuery: Mock
  export const defineLive: Mock
}

// next/cache: revalidateTag in Next.js 16 requires 2 args; tests call it with 1 via mock.
// Widen the signature so test code compiles.
declare module 'next/cache' {
  import { Mock } from 'vitest'
  export const revalidateTag: Mock
  export const unstable_cache: Mock
}
