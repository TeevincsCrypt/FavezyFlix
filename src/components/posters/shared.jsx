import { useId } from 'react';

/** Unique, URL-safe SVG ids so the same poster can render many times on a page. */
export function useSvgIds(prefix) {
  const raw = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  return (name) => `${prefix}-${raw}-${name}`;
}

export function PosterSvg({ children, label, slice, className }) {
  return (
    <svg
      viewBox="0 0 400 600"
      preserveAspectRatio={slice ? 'xMidYMid slice' : 'xMidYMid meet'}
      role="img"
      aria-label={label}
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      {children}
    </svg>
  );
}

/** Small "F  FAVEZYFLIX ORIGINAL" mark at the top of every poster. */
export function OriginalMark({ x = 24, y = 34, color = '#ffffff' }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M0 -16h12v4H5v4h6v4H5v8H0z" fill="#E50914" />
      <text x="18" y="0" fontFamily="Bebas Neue, Impact, sans-serif" fontSize="12" letterSpacing="3.2" fill={color} opacity="0.92">
        FAVEZYFLIX ORIGINAL
      </text>
    </g>
  );
}

/** Movie-poster style billing block. */
export function Billing({ y = 560, color = '#ffffff', date = 'NOW STREAMING' }) {
  const font = 'Bebas Neue, Impact, sans-serif';
  return (
    <g fill={color} fontFamily={font} textAnchor="middle" opacity="0.72">
      <text x="200" y={y} fontSize="8.4" letterSpacing="1.4">
        FAVEZYFLIX PRESENTS · A TIMELINE PICTURES PRODUCTION · STARRING DR. FAVEZY
      </text>
      <text x="200" y={y + 11} fontSize="8.4" letterSpacing="1.4">
        MUSIC BY THE GROUP CHAT · EDITED BY THE ALGORITHM · WRITTEN BY THE TIMELINE
      </text>
      <text x="200" y={y + 28} fontSize="12" letterSpacing="5" opacity="0.95">
        {date}
      </text>
    </g>
  );
}
