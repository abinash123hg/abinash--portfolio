import React from 'react';
import { AppDefinition } from '../../types';
import { HomeIconAppearance } from '../../store/useOSStore';
import { AppIconGlyph } from '../ui/AppIconGlyph';

/** Mix a hex colour toward black so tinted icons keep the iOS two-tone squircle. */
const shade = (hex: string, amount: number) => {
  const clean = hex.replace('#', '');
  const full = clean.length === 3 ? clean.split('').map((c) => c + c).join('') : clean;
  const num = parseInt(full, 16);
  if (Number.isNaN(num)) return hex;
  const r = Math.round(((num >> 16) & 255) * (1 - amount));
  const g = Math.round(((num >> 8) & 255) * (1 - amount));
  const b = Math.round((num & 255) * (1 - amount));
  return `rgb(${r}, ${g}, ${b})`;
};

export const TINT_SWATCHES = [
  { name: 'Blue', value: '#0A84FF' },
  { name: 'Purple', value: '#BF5AF2' },
  { name: 'Pink', value: '#FF375F' },
  { name: 'Orange', value: '#FF9F0A' },
  { name: 'Green', value: '#30D158' },
  { name: 'Graphite', value: '#8E8E93' }
];

interface IconSurfaceProps {
  app: AppDefinition;
  appearance: HomeIconAppearance;
  size?: string;
  radius?: string;
  className?: string;
}

/**
 * The squircle itself. All three surfaces (home grid, App Library, context menu)
 * share it so Light / Dark / Tinted rendering stays identical everywhere.
 */
export const IconSurface: React.FC<IconSurfaceProps> = ({
  app,
  appearance,
  size = 'var(--ios-icon-size, 60px)',
  radius = 'var(--ios-icon-radius, 13.5px)',
  className = ''
}) => {
  const { mode, tint } = appearance;
  const tinted = mode === 'tinted';

  return (
    <div
      data-app-id={app.id}
      className={`ios-app-tile relative overflow-hidden flex items-center justify-center text-white shadow-[0_4px_10px_rgba(0,0,0,0.32)] ${
        tinted ? '' : `bg-gradient-to-b ${app.gradient}`
      } ${className}`}
      style={{
        width: size,
        height: size,
        borderRadius: radius,
        // The home-screen CSS sizes every glyph from this variable; percentage
        // keeps it proportional on the smaller library / menu surfaces too.
        ['--ios-icon-glyph' as string]: '52%',
        ...(tinted
          ? { backgroundImage: `linear-gradient(180deg, ${tint} 0%, ${shade(tint, 0.26)} 100%)` }
          : {})
      }}
      data-icon-mode={mode}
    >
      <AppIconGlyph name={app.iconName} className="text-white" />
      {mode === 'dark' && (
        <span
          aria-hidden
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'linear-gradient(180deg, rgba(0,0,0,0.28), rgba(0,0,0,0.5))' }}
        />
      )}
      {mode === 'light' && (
        <span
          aria-hidden
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'linear-gradient(180deg, rgba(255,255,255,0.22), rgba(255,255,255,0.08))' }}
        />
      )}
    </div>
  );
};
