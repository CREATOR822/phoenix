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
    alias: {
      '@': path.resolve(__dirname, './src'),
      // Mock next/font/local for Vitest — next/font is a Next.js build-time module
      // that cannot run in jsdom. Tests validate .variable correctness via this mock.
      'next/font/local': path.resolve(__dirname, './tests/__mocks__/next-font-local.ts'),
      // Mock next-sanity — calls Sanity CDN and Next.js cache APIs at runtime.
      'next-sanity': path.resolve(__dirname, './tests/__mocks__/next-sanity.ts'),
      // Mock next/cache — revalidateTag/unstable_cache are Next.js server-only APIs.
      'next/cache': path.resolve(__dirname, './tests/__mocks__/next-cache.ts'),
      // Mock next/headers — draftMode/cookies are Next.js server-only APIs.
      'next/headers': path.resolve(__dirname, './tests/__mocks__/next-headers.ts'),
    },
  },
});
