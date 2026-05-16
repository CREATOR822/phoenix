/**
 * Mock for next/cache in Vitest test environment.
 * next/cache functions (revalidateTag, unstable_cache) are Next.js server-side
 * APIs that only run in the Next.js runtime. In jsdom tests we stub them so
 * revalidation route tests can assert tag dispatch without a real Next.js server.
 */
import { vi } from 'vitest';

export const revalidateTag = vi.fn();
export const unstable_cache = vi.fn((fn: Function) => fn);
