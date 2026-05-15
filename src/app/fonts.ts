import localFont from 'next/font/local';

export const satoshi = localFont({
  src: [
    {
      path: '../../public/fonts/Satoshi-Variable.woff2',
      style: 'normal',
      weight: '300 900',
    },
    {
      path: '../../public/fonts/Satoshi-VariableItalic.woff2',
      style: 'italic',
      weight: '300 900',
    },
  ],
  variable: '--font-satoshi',
  display: 'swap',
  preload: true,
  adjustFontFallback: 'Arial',
});

export const inter = localFont({
  src: [
    {
      path: '../../public/fonts/Inter-Variable.woff2',
      style: 'normal',
      weight: '100 900',
    },
    {
      path: '../../public/fonts/Inter-VariableItalic.woff2',
      style: 'italic',
      weight: '100 900',
    },
  ],
  variable: '--font-inter',
  display: 'swap',
  preload: true,
  adjustFontFallback: 'Arial',
});

export const geistMono = localFont({
  src: [
    {
      path: '../../public/fonts/GeistMono-Variable.woff2',
      style: 'normal',
      weight: '100 900',
    },
  ],
  variable: '--font-mono',
  display: 'swap',
  preload: false,
});
