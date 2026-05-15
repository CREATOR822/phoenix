import { describe, it, expect } from 'vitest';
import { render } from '@testing-library/react';
import { Logo } from '@/components/brand/Logo';

describe('Logo component', () => {
  it('renders mark variant without errors', () => {
    const { container } = render(<Logo variant="mark" />);
    expect(container.querySelector('svg')).not.toBeNull();
  });
  it('renders horizontal variant without errors', () => {
    const { container } = render(<Logo variant="horizontal" />);
    expect(container.querySelector('svg')).not.toBeNull();
  });
  it('renders vertical variant without errors', () => {
    const { container } = render(<Logo variant="vertical" />);
    expect(container.querySelector('svg')).not.toBeNull();
  });
  it('horizontal variant includes wordmark text', () => {
    const { getByText } = render(<Logo variant="horizontal" />);
    expect(getByText('PHOENIX TECH')).toBeTruthy();
  });
  it('accent fill uses CSS variable not hardcoded hex', () => {
    const { container } = render(<Logo variant="mark" fill="accent" />);
    const svg = container.querySelector('svg');
    expect(svg?.innerHTML).not.toContain('#22D3EE');
    expect(svg?.outerHTML).toContain('var(--color-primary)');
  });
  it('SVG path data contains no curve commands', () => {
    const { container } = render(<Logo variant="mark" />);
    const paths = container.querySelectorAll('path, polygon');
    paths.forEach((p) => {
      const d = p.getAttribute('d') ?? '';
      expect(d).not.toMatch(/[CcQqAaSsTt]/);
    });
  });
});
