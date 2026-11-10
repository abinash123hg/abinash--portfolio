import React from 'react';

type SwashTone = 'blue' | 'violet';
type SwashScale = 'display' | 'inline';

interface SwashProps {
  tone?: SwashTone;
  scale?: SwashScale;
  /** Adds the entry flourish that grows out of the leading capital. */
  initial?: boolean;
  className?: string;
  children: React.ReactNode;
}

/**
 * Additive calligraphic layer: the letterforms keep their own family, size and
 * colour. Only the drawn strokes carry the blue→cyan / violet gradient.
 */
export const Swash: React.FC<SwashProps> = ({
  tone = 'blue',
  scale = 'inline',
  initial = false,
  className = '',
  children,
}) => {
  const rawId = React.useId();
  const uid = `swash-${rawId.replace(/[^a-zA-Z0-9-]/g, '')}`;

  return (
    <span className={`swash swash--${scale} swash--${tone}${initial ? ' swash--initial' : ''} ${className}`.trim()}>
      {initial && (
        <svg className="swash__initial" viewBox="0 0 40 60" aria-hidden="true" focusable="false">
          <defs>
            <linearGradient id={`${uid}-i`} x1="0" y1="1" x2="1" y2="0">
              <stop offset="0%" style={{ stopColor: 'var(--swash-stop-1)' }} />
              <stop offset="100%" style={{ stopColor: 'var(--swash-stop-3)' }} />
            </linearGradient>
          </defs>
          <g fill="none" stroke={`url(#${uid}-i)`} strokeLinecap="round" strokeLinejoin="round">
            <path d="M31 57C13 54 3 41 8 29 13 17 29 15 33 25c3 8-5 14-11 11-6-3-6-11 1-15 4-3 9-3 13-1" strokeWidth="1.05" />
            <path d="M31 57C19 55 11 47 12 37" strokeWidth="0.8" opacity="0.55" />
          </g>
        </svg>
      )}

      <svg className="swash__flourish" viewBox="0 0 320 20" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id={`${uid}-w`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" style={{ stopColor: 'var(--swash-stop-1)' }} />
            <stop offset="55%" style={{ stopColor: 'var(--swash-stop-2)' }} />
            <stop offset="100%" style={{ stopColor: 'var(--swash-stop-3)' }} />
          </linearGradient>
        </defs>
        <g fill="none" stroke={`url(#${uid}-w)`} strokeLinecap="round">
          <path d="M6 12C36 4 62 4 92 10s58 8 88 1 62-8 92 0 34 4 42 2" strokeWidth="1" vectorEffect="non-scaling-stroke" />
          <path d="M22 15c28-6 50-6 76-1s56 6 84 0 52-7 78-2" strokeWidth="0.75" opacity="0.5" vectorEffect="non-scaling-stroke" />
        </g>
      </svg>

      <span className="swash__text">{children}</span>
    </span>
  );
};
