import type { NextConfig } from 'next';

const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  // SAMEORIGIN (not DENY) — allows Sanity Presentation Tool to embed site pages
  // in its iframe for draft preview (Studio is same-origin as the site).
  // DENY would block the iframe unconditionally, breaking CMS-03.
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
];

const nextConfig: NextConfig = {
  async headers() {
    return [{ source: '/((?!studio).*)', headers: securityHeaders }];
  },
};

export default nextConfig;
