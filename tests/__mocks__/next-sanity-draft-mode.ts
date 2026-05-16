/**
 * Mock for next-sanity/draft-mode in Vitest test environment.
 * defineEnableDraftMode requires Sanity credentials and Next.js draft mode cookie handling.
 * In jsdom tests we stub it to return a minimal GET handler.
 */
import { vi } from 'vitest';

export const defineEnableDraftMode = vi.fn(() => ({
  GET: vi.fn(() => new Response('ok', { status: 200 })),
}));
