/**
 * Mock for next-sanity in Vitest test environment.
 * next-sanity calls Next.js cache APIs and Sanity's CDN at runtime.
 * In jsdom tests we mock createClient, defineLive, defineQuery, and parseBody
 * so that schema/client tests can verify env var wiring without network calls.
 */
import { vi } from 'vitest';

export const createClient = vi.fn(() => ({
  fetch: vi.fn(),
  withConfig: vi.fn().mockReturnThis(),
}));

export const defineQuery = vi.fn((query: string) => query);

export const defineLive = vi.fn(() => ({
  sanityFetch: vi.fn(),
  SanityLive: vi.fn(),
}));

export const parseBody = vi.fn();
