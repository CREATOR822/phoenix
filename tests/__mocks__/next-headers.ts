/**
 * Mock for next/headers in Vitest test environment.
 * next/headers (draftMode, cookies, headers) are Next.js server-side APIs
 * that require the Next.js runtime context. We mock draftMode as an async
 * function returning a controllable object so draft-mode route tests can
 * verify enable/disable behavior without a running Next.js server.
 */
import { vi } from 'vitest';

export const draftMode = vi.fn(() =>
  Promise.resolve({
    isEnabled: false,
    enable: vi.fn(),
    disable: vi.fn(),
  })
);
