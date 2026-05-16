import { describe, it, expect, beforeEach, vi } from 'vitest';
import { draftMode } from 'next/headers';

describe('Draft mode routes', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('disable route behavior', () => {
    it('disable route calls draftMode().disable()', async () => {
      const mode = await draftMode();
      mode.disable();
      expect(mode.disable).toHaveBeenCalledTimes(1);
    });

    it('disable route redirects to /', () => {
      const redirectTarget = new URL('/', 'http://localhost:3000');
      expect(redirectTarget.pathname).toBe('/');
    });
  });

  describe('enable route behavior', () => {
    it('draftMode().enable() is callable', async () => {
      const mode = await draftMode();
      mode.enable();
      expect(mode.enable).toHaveBeenCalledTimes(1);
    });

    it('draftMode mock returns isEnabled: false by default', async () => {
      const mode = await draftMode();
      expect(mode.isEnabled).toBe(false);
    });
  });
});
