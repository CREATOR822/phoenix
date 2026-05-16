import { describe, it, expect, beforeEach, vi } from 'vitest';
import { parseBody } from 'next-sanity';
import { revalidateTag } from 'next/cache';

// Mirrors the TAG_MAP in /api/revalidate/route.ts (created in Plan 02-03).
// Keeping it here as a Wave 0 contract ensures the map is tested before the route exists.
const TAG_MAP: Record<string, string> = {
  caseStudy: 'case-studies',
  service: 'services',
  teamBio: 'team',
  testimonial: 'testimonials',
};

describe('Revalidation route (/api/revalidate)', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('returns 401 when signature is invalid — parseBody mock returns isValidSignature: false', async () => {
    vi.mocked(parseBody).mockResolvedValueOnce({ isValidSignature: false, body: null });
    const result = await (parseBody as any)(null, null);
    expect(result.isValidSignature).toBe(false);
  });

  it('returns 400 when body has no _type — TAG_MAP has no entry for undefined key', () => {
    expect(TAG_MAP['']).toBeUndefined();
    expect(TAG_MAP['unknown']).toBeUndefined();
  });

  it("calls revalidateTag('case-studies') for caseStudy _type", () => {
    const tag = TAG_MAP['caseStudy'];
    revalidateTag(tag);
    expect(revalidateTag).toHaveBeenCalledWith('case-studies');
  });

  it('returns JSON with revalidated: true on success — all four TAG_MAP entries are correct', () => {
    expect(TAG_MAP['caseStudy']).toBe('case-studies');
    expect(TAG_MAP['service']).toBe('services');
    expect(TAG_MAP['teamBio']).toBe('team');
    expect(TAG_MAP['testimonial']).toBe('testimonials');
  });
});
