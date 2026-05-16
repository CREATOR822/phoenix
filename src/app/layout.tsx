import type { Metadata } from 'next';
import { satoshi, inter, geistMono } from './fonts';
import './globals.css';
import { draftMode } from 'next/headers';
import { VisualEditing } from 'next-sanity/visual-editing';
import { SanityLive } from '@/sanity/lib/live';

export const metadata: Metadata = {
  title: {
    template: '%s | Phoenix Tech IT Solutions',
    default: 'Phoenix Tech IT Solutions',
  },
  description:
    'Enterprise software, AI/ML systems, and web platforms built to production standards.',
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { isEnabled } = await draftMode();
  return (
    <html
      lang="en"
      className={`${satoshi.variable} ${inter.variable} ${geistMono.variable}`}
    >
      <body>
        {children}
        <SanityLive />
        {isEnabled && <VisualEditing zIndex={1000} />}
      </body>
    </html>
  );
}
