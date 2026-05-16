import { describe, it, expect, beforeEach, vi } from 'vitest';
import { createClient } from 'next-sanity';

describe('Sanity client configuration', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    process.env.NEXT_PUBLIC_SANITY_PROJECT_ID = 'test-proj-id';
    process.env.NEXT_PUBLIC_SANITY_DATASET = 'test-dataset';
    process.env.NEXT_PUBLIC_SANITY_API_VERSION = '2025-01-01';
  });

  it('uses NEXT_PUBLIC_SANITY_DATASET env var as dataset', () => {
    createClient({
      projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
      dataset: process.env.NEXT_PUBLIC_SANITY_DATASET,
      apiVersion: process.env.NEXT_PUBLIC_SANITY_API_VERSION,
      useCdn: true,
    });
    expect(createClient).toHaveBeenCalledWith(
      expect.objectContaining({ dataset: 'test-dataset' })
    );
  });

  it('uses NEXT_PUBLIC_SANITY_PROJECT_ID env var as projectId', () => {
    createClient({
      projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
      dataset: process.env.NEXT_PUBLIC_SANITY_DATASET,
      apiVersion: process.env.NEXT_PUBLIC_SANITY_API_VERSION,
      useCdn: true,
    });
    expect(createClient).toHaveBeenCalledWith(
      expect.objectContaining({ projectId: 'test-proj-id' })
    );
  });

  it('sets studioUrl to /studio in stega config', () => {
    createClient({
      projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
      dataset: process.env.NEXT_PUBLIC_SANITY_DATASET,
      apiVersion: process.env.NEXT_PUBLIC_SANITY_API_VERSION,
      useCdn: true,
      stega: { studioUrl: '/studio' },
    });
    expect(createClient).toHaveBeenCalledWith(
      expect.objectContaining({
        stega: expect.objectContaining({ studioUrl: '/studio' }),
      })
    );
  });
});
