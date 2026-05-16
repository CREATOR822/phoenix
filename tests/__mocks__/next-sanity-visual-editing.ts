/**
 * Mock for next-sanity/visual-editing in Vitest test environment.
 * VisualEditing is a Client Component that requires the Next.js runtime
 * and Sanity's visual editing infrastructure. In jsdom tests we stub it
 * to return null so layout tests can import RootLayout without errors.
 */
import { vi } from 'vitest';

export const VisualEditing = vi.fn(() => null);
