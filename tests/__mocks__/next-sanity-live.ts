/**
 * Mock for next-sanity/live in Vitest test environment.
 * defineLive requires Sanity project credentials and Next.js runtime APIs.
 * In jsdom tests we stub it to return controllable functions.
 */
import { vi } from 'vitest';

export const defineLive = vi.fn(() => ({
  sanityFetch: vi.fn(),
  SanityLive: vi.fn(() => null),
}));
