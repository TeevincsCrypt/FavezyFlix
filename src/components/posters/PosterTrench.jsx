import { useMemo } from 'react';
import { seeded } from '../../lib/utils';
import { Billing, OriginalMark, PosterSvg, useSvgIds } from './shared';

function buildCandles() {
  const rand = seeded(42);
  const candles = [];
  let level = 380;
  const width = 13;
  for (let i = 0; i < 31; i++) {
    const x = i * width;
    const delta = (rand() - 0.52) * 46;
    const open = level;
    const close = Math.max(300, Math.min(430, level + delta));
    level = close;
    const top = Math.min(open, close);
    const bottom = Math.max(open, close);
    candles.push({
      x,
      top,
      bottom: Math.max(bottom, top + 6),
      wickTop: top - 6 - rand() * 18,
      up: close < open,
    });
  }
  return candles;
}

export default function PosterTrench({ className, slice }) {
  const id = useSvgIds('trench');
  const candles = useMemo(buildCandles, []);
  const peak = candles.reduce((a, c) => (c.top < a.top ? c : a), candles[0]);
  const rain = useMemo(() => {
    const rand = seeded(7);
    return Array.from({ length: 70 }, () => ({ x: rand() * 440, y: rand() * 600, l: 10 + rand() * 22 }));
  }, []);

  return (
    <PosterSvg label="Poster: The Trench Chronicles" slice={slice} className={className}>
      <defs>
        <linearGradient id={id('bg')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#050806" />
          <stop offset="0.45" stopColor="#1b2a20" />
          <stop offset="0.7" stopColor="#2c3b2b" />
          <stop offset="1" stopColor="#040504" />
        </linearGradient>
        <linearGradient id={id('beam')} x1="0" y1="1" x2="0.4" y2="0">
          <stop offset="0" stopColor="#E8E2D0" stopOpacity="0.28" />
          <stop offset="1" stopColor="#E8E2D0" stopOpacity="0" />
        </linearGradient>
        <filter id={id('blur')} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="18" />
        </filter>
        <linearGradient id={id('fade')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0.5" stopColor="#040504" stopOpacity="0" />
          <stop offset="1" stopColor="#040504" stopOpacity="1" />
        </linearGradient>
      </defs>

      <rect width="400" height="600" fill={`url(#${id('bg')})`} />
      {/* searchlights */}
      <polygon points="40,600 150,0 260,0" fill={`url(#${id('beam')})`} />
      <polygon points="370,600 330,0 420,0" fill={`url(#${id('beam')})`} opacity="0.6" />

      {/* fog */}
      <g filter={`url(#${id('blur')})`} fill="#8FA37A" opacity="0.22">
        <ellipse cx="90" cy="300" rx="140" ry="30" />
        <ellipse cx="320" cy="340" rx="150" ry="26" />
        <ellipse cx="200" cy="410" rx="220" ry="34" opacity="0.7" />
      </g>

      {/* rain */}
      <g stroke="#E8E2D0" strokeOpacity="0.1" strokeWidth="1">
        {rain.map((r, i) => (
          <line key={i} x1={r.x} y1={r.y} x2={r.x - r.l * 0.35} y2={r.y + r.l} />
        ))}
      </g>

      {/* candlestick ridge */}
      <g>
        {candles.map((c, i) => (
          <g key={i}>
            <line x1={c.x + 6} y1={c.wickTop} x2={c.x + 6} y2={c.bottom + 8} stroke="#0a0f0b" strokeWidth="1.6" />
            <rect x={c.x + 1.5} y={c.top} width="9" height={600 - c.top} fill="#070a08" />
            <rect x={c.x + 1.5} y={c.top} width="9" height="2" fill={c.up ? '#8FA37A' : '#E50914'} opacity="0.75" />
          </g>
        ))}
      </g>

      {/* lone figure on the peak */}
      <g transform={`translate(${peak.x + 6} ${peak.wickTop - 1})`} fill="#070a08">
        <circle cx="0" cy="-30" r="4.2" />
        <path d="M-4 -25 h8 l2 14 h-2 l-1 11 h-2.2 l-0.8 -9 l-0.8 9 h-2.2 l-1 -11 h-2 z" />
        <path d="M4 -23 l9 -10 l1.4 1.2 l-8.6 11 z" />
      </g>

      <rect width="400" height="600" fill={`url(#${id('fade')})`} />

      <OriginalMark color="#E8E2D0" />
      <text x="200" y="72" textAnchor="middle" fontFamily="Bebas Neue, Impact, sans-serif" fontSize="14" letterSpacing="6" fill="#E8E2D0" opacity="0.85">
        EVERY CHART HAS A STORY.
      </text>

      <rect x="176" y="438" width="48" height="2" fill="#E50914" />
      <text x="200" y="496" textAnchor="middle" fontFamily="Bebas Neue, Impact, sans-serif" fontSize="74" letterSpacing="8" fill="#E8E2D0">
        THE TRENCH
      </text>
      <text x="200" y="532" textAnchor="middle" fontFamily="Bebas Neue, Impact, sans-serif" fontSize="34" letterSpacing="21" fill="#8FA37A">
        CHRONICLES
      </text>

      <Billing y={556} color="#E8E2D0" date="SURVIVE THE CHART · NOW STREAMING" />
    </PosterSvg>
  );
}
