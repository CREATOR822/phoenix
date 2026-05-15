import type { Metadata } from 'next';
import { satoshi, inter, geistMono } from './fonts';
import './globals.css';

export const metadata: Metadata = {
  title: {
    template: '%s | Phoenix Tech IT Solutions',
    default: 'Phoenix Tech IT Solutions',
  },
  description:
    'Enterprise software, AI/ML systems, and web platforms built to production standards.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${satoshi.variable} ${inter.variable} ${geistMono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
