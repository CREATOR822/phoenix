/**
 * Mock for next/font/local in Vitest test environment.
 * next/font/local is a Next.js build-time module that processes font files
 * and emits CSS variables. In jsdom tests, we mock it to return an object
 * with the declared variable name so font configuration tests can verify
 * the variable property without requiring a full Next.js build.
 */
interface LocalFontOptions {
  variable?: string;
  src: Array<{ path: string; style?: string; weight?: string }> | string;
  display?: string;
  preload?: boolean;
  adjustFontFallback?: string;
}

interface FontResult {
  variable: string;
  className: string;
  style: { fontFamily: string };
}

export default function localFont(options: LocalFontOptions): FontResult {
  const variable = options.variable ?? '--font-unknown';
  return {
    variable,
    className: variable.replace('--', ''),
    style: { fontFamily: variable },
  };
}
