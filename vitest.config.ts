import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    setupFiles: ['./tests/setup.ts'],
    globals: true,
  },
  resolve: {
    alias: [
      {
        find: '@',
        replacement: path.resolve(__dirname, './src'),
      },
      // Mock next/font/local for Vitest — next/font is a Next.js build-time module
      // that cannot run in jsdom. Tests validate .variable correctness via this mock.
      {
        find: 'next/font/local',
        replacement: path.resolve(__dirname, './tests/__mocks__/next-font-local.ts'),
      },
      // Mock next-sanity subpath exports — must come before 'next-sanity' base alias
      // to prevent Vite prefix-matching the base alias for subpath imports.
      {
        find: 'next-sanity/visual-editing',
        replacement: path.resolve(__dirname, './tests/__mocks__/next-sanity-visual-editing.ts'),
      },
      {
        find: 'next-sanity/live',
        replacement: path.resolve(__dirname, './tests/__mocks__/next-sanity-live.ts'),
      },
      {
        find: 'next-sanity/draft-mode',
        replacement: path.resolve(__dirname, './tests/__mocks__/next-sanity-draft-mode.ts'),
      },
      {
        find: 'next-sanity/webhook',
        replacement: path.resolve(__dirname, './tests/__mocks__/next-sanity-webhook.ts'),
      },
      // Mock next-sanity base — calls Sanity CDN and Next.js cache APIs at runtime.
      {
        find: 'next-sanity',
        replacement: path.resolve(__dirname, './tests/__mocks__/next-sanity.ts'),
      },
      // Mock next/cache — revalidateTag/unstable_cache are Next.js server-only APIs.
      {
        find: 'next/cache',
        replacement: path.resolve(__dirname, './tests/__mocks__/next-cache.ts'),
      },
      // Mock next/headers — draftMode/cookies are Next.js server-only APIs.
      {
        find: 'next/headers',
        replacement: path.resolve(__dirname, './tests/__mocks__/next-headers.ts'),
      },
    ],
  },
});
