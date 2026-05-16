/**
 * Mock for next-sanity/webhook in Vitest test environment.
 * parseBody performs HMAC-SHA256 signature validation against raw request body.
 * In jsdom tests we stub it so revalidation route tests can control the result.
 */
import { vi } from 'vitest';

export const parseBody = vi.fn();
