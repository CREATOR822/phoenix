import { describe, it, expect } from 'vitest';
import { satoshi, inter, geistMono } from '@/app/fonts';

describe('Font configuration', () => {
  it('satoshi emits --font-satoshi CSS variable', () => {
    expect(satoshi.variable).toBe('--font-satoshi');
  });
  it('inter emits --font-inter CSS variable', () => {
    expect(inter.variable).toBe('--font-inter');
  });
  it('geistMono emits --font-mono CSS variable', () => {
    expect(geistMono.variable).toBe('--font-mono');
  });
  it('satoshi has preload enabled', () => {
    expect((satoshi as any).style?.declarations?.preload).not.toBe(false);
  });
});
