import { useMemo } from 'react';
import { seeded } from '../../lib/utils';
import { Billing, OriginalMark, PosterSvg, useSvgIds } from './shared';

export default function PosterSixFigure({ className, slice }) {
  const id = useSvgIds('six');
  const digits = useMemo(() => {
    const rand = seeded(1337);
    return Array.from({ length: 16 }, (_, col) => ({
      x: 14 + col * 25,
      chars: Array.from({ length: 14 }, () => (rand() > 0.5 ? '1' : '0')),
      o: 0.05 + rand() * 0.12,
      dy: rand() * 40,
    }));
  }, []);

  const chart = '20,372 62,352 96,362 132,318 168,330 204,276 238,292 270,232 304,246 340,176 372,150';

  return (
    <PosterSvg label="Poster: The Six-Figure Chronicles" slice={slice} className={className}>
      <defs>
        <linearGradient id={id('bg')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#02070c" />
          <stop offset="0.5" stopColor="#06202e" />
          <stop offset="1" stopColor="#010304" />
        </linearGradient>
        <radialGradient id={id('horizon')} cx="50%" cy="56%" r="50%">
          <stop offset="0" stopColor="#3FD6C2" stopOpacity="0.4" />
          <stop offset="1" stopColor="#3FD6C2" stopOpacity="0" />
        </radialGradient>
        <filter id={id('glow')} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="4" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <linearGradient id={id('chartFill')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#D6AD60" stopOpacity="0.35" />
          <stop offset="1" stopColor="#D6AD60" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={id('fade')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0.55" stopColor="#010304" stopOpacity="0" />
          <stop offset="1" stopColor="#010304" stopOpacity="1" />
        </linearGradient>
      </defs>

      <rect width="400" height="600" fill={`url(#${id('bg')})`} />

      {/* digital rain */}
      <g fontFamily="ui-monospace, monospace" fontSize="13" fill="#3FD6C2">
        {digits.map((col) => (
          <text key={col.x} x={col.x} y={col.dy} opacity={col.o}>
            {col.chars.map((c, i) => (
              <tspan key={i} x={col.x} dy="22">
                {c}
              </tspan>
            ))}
          </text>
        ))}
      </g>

      {/* giant six */}
      <text x="200" y="400" textAnchor="middle" fontFamily="Bebas Neue, Impact, sans-serif" fontSize="420" fill="none" stroke="#3FD6C2" strokeOpacity="0.22" strokeWidth="2">
        6
      </text>

      <rect width="400" height="600" fill={`url(#${id('horizon')})`} />

      {/* perspective grid floor */}
      <g stroke="#3FD6C2" strokeOpacity="0.28" strokeWidth="1">
        {Array.from({ length: 15 }, (_, i) => -360 + i * 80).map((x) => (
          <line key={x} x1="200" y1="388" x2={x + 200} y2="600" />
        ))}
        {[392, 398, 408, 422, 442, 470, 508, 560].map((y) => (
          <line key={y} x1="0" y1={y} x2="400" y2={y} />
        ))}
      </g>

      {/* rising chart */}
      <polygon points={`20,388 ${chart} 372,388`} fill={`url(#${id('chartFill')})`} />
      <polyline points={chart} fill="none" stroke="#F3D99B" strokeWidth="3" strokeLinejoin="round" filter={`url(#${id('glow')})`} />
      <path d="M362 140 L384 140 L384 162" fill="none" stroke="#F3D99B" strokeWidth="3" filter={`url(#${id('glow')})`} />

      <rect width="400" height="600" fill={`url(#${id('fade')})`} />

      <OriginalMark color="#d8fff9" />
      <g transform="translate(296 20)">
        <rect width="80" height="20" fill="none" stroke="#3FD6C2" strokeOpacity="0.8" />
        <text x="40" y="14" textAnchor="middle" fontFamily="Bebas Neue, Impact, sans-serif" fontSize="11" letterSpacing="1.6" fill="#3FD6C2">
          A WORK OF FICTION
        </text>
      </g>
      <text x="200" y="72" textAnchor="middle" fontFamily="Bebas Neue, Impact, sans-serif" fontSize="14" letterSpacing="4" fill="#d8fff9" opacity="0.85">
        AMBITION HAS A PRICE. FORTUNE HAS A PLOT TWIST.
      </text>

      <text x="200" y="474" textAnchor="middle" fontFamily="Bebas Neue, Impact, sans-serif" fontSize="62" letterSpacing="5" fill="#ffffff">
        THE SIX-FIGURE
      </text>
      <text x="200" y="526" textAnchor="middle" fontFamily="Bebas Neue, Impact, sans-serif" fontSize="52" letterSpacing="15" fill="#3FD6C2" filter={`url(#${id('glow')})`}>
        CHRONICLES
      </text>

      <Billing y={556} color="#d8fff9" date="NOT FINANCIAL ADVICE · NOW STREAMING" />
    </PosterSvg>
  );
}
