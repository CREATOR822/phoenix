import { cn } from '@/lib/utils';

interface LogoProps {
  variant?: 'mark' | 'horizontal' | 'vertical';
  fill?: 'default' | 'accent' | 'currentColor';
  className?: string;
  height?: number;
}

/**
 * Phoenix Tech Logo component.
 *
 * The mark is a geometric phoenix abstraction built on a 24-unit grid.
 * SVG path data contains ONLY M, L, H, V, Z commands — no curves (D-07).
 * Colors reference CSS custom properties only — no hardcoded hex (D-13).
 *
 * Approved fill combinations (UI-SPEC):
 *   default      → mark: var(--color-fg) white on dark background
 *   accent       → mark: var(--color-primary) cyan on dark background
 *   currentColor → mark: inherits parent text color (SVG sprite mode)
 */
export function Logo({
  variant = 'horizontal',
  fill = 'default',
  className,
  height,
}: LogoProps) {
  const markFill =
    fill === 'accent'
      ? 'var(--color-primary)'
      : fill === 'currentColor'
        ? 'currentColor'
        : 'var(--color-fg)';

  const wordmarkColor = 'var(--color-fg)';

  // Phoenix mark SVG — 24-unit grid, only M L H V Z commands
  // Geometric ascending form: central spine with angular wings implying upward thrust
  const markPath =
    'M 4 20 L 10 6 L 12 10 L 12 2 L 14 6 L 20 20 L 16 16 L 14 8 L 12 14 L 10 8 L 8 16 Z';

  const svgHeight = height ?? (variant === 'mark' ? 40 : 32);

  const markSvg = (
    <svg
      viewBox="0 0 24 24"
      height={svgHeight}
      width={svgHeight}
      aria-hidden="true"
      fill={markFill}
    >
      <path d={markPath} />
    </svg>
  );

  if (variant === 'mark') {
    return (
      <span className={cn(className)} style={height ? { display: 'inline-flex' } : undefined}>
        {markSvg}
      </span>
    );
  }

  const wordmark = (
    <span
      style={{
        fontFamily: "var(--font-satoshi), 'Satoshi', sans-serif",
        fontWeight: 900,
        letterSpacing: 'var(--tracking-brand)',
        textTransform: 'uppercase' as const,
        color: wordmarkColor,
        fontSize: `${Math.round(svgHeight * 0.5)}px`,
        lineHeight: 1,
        whiteSpace: 'nowrap' as const,
      }}
    >
      PHOENIX TECH
    </span>
  );

  if (variant === 'vertical') {
    return (
      <div
        className={cn('flex flex-col items-center gap-2', className)}
        style={height ? { height: `${height}px` } : undefined}
      >
        {markSvg}
        {wordmark}
      </div>
    );
  }

  // Default: horizontal
  return (
    <div
      className={cn('flex items-center gap-4', className)}
      style={height ? { height: `${height}px` } : undefined}
    >
      {markSvg}
      {wordmark}
    </div>
  );
}

export default Logo;
