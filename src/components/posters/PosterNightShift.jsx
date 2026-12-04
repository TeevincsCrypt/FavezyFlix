import { useMemo } from 'react';
import { seeded } from '../../lib/utils';
import { Billing, OriginalMark, PosterSvg, useSvgIds } from './shared';

function buildCity() {
  const rand = seeded(99);
  const buildings = [];
  let x = -6;
  while (x < 410) {
    const w = 26 + rand() * 40;
    const top = 300 + rand() * 120;
    const windows = [];
    for (let wy = top + 10; wy < 600; wy += 14) {
      for (let wx = x + 6; wx < x + w - 8; wx += 10) {
        const r = rand();
        if (r > 0.78) windows.push({ x: wx, y: wy, c: r > 0.95 ? '#FF4FD8' : '#FFD27A' });
      }
    }
    buildings.push({ x, w, top, windows, antenna: rand() > 0.7 });
    x += w + 2;
  }
  return buildings;
}

export default function PosterNightShift({ className, slice }) {
  const id = useSvgIds('night');
  const city = useMemo(buildCity, []);
  const stars = useMemo(() => {
    const rand = seeded(5);
    return Array.from({ length: 60 }, () => ({ x: rand() * 400, y: rand() * 300, r: rand() * 1.3 + 0.2, o: 0.3 + rand() * 0.7 }));
  }, []);

  return (
    <PosterSvg label="Poster: The Night Shift" slice={slice} className={className}>
      <defs>
        <linearGradient id={id('bg')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#07031a" />
          <stop offset="0.5" stopColor="#2a0b45" />
          <stop offset="0.75" stopColor="#6a1458" />
          <stop offset="1" stopColor="#12041a" />
        </linearGradient>
        <radialGradient id={id('moonGlow')} cx="50%" cy="50%" r="50%">
          <stop offset="0.3" stopColor="#FFE9C9" stopOpacity="0.45" />
          <stop offset="1" stopColor="#FFE9C9" stopOpacity="0" />
        </radialGradient>
        <filter id={id('neon')} x="-20%" y="-40%" width="140%" height="180%">
          <feGaussianBlur stdDeviation="5" result="b1" />
          <feGaussianBlur stdDeviation="12" result="b2" />
          <feMerge>
            <feMergeNode in="b2" />
            <feMergeNode in="b1" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <linearGradient id={id('fade')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0.6" stopColor="#0a0210" stopOpacity="0" />
          <stop offset="1" stopColor="#0a0210" stopOpacity="1" />
        </linearGradient>
      </defs>

      <rect width="400" height="600" fill={`url(#${id('bg')})`} />
      {stars.map((s, i) => (
        <circle key={i} cx={s.x} cy={s.y} r={s.r} fill="#fff" opacity={s.o} />
      ))}

      <circle cx="292" cy="150" r="120" fill={`url(#${id('moonGlow')})`} />
      <circle cx="292" cy="150" r="56" fill="#FFE9C9" />
      <circle cx="274" cy="136" r="9" fill="#ecd2ad" />
      <circle cx="306" cy="170" r="13" fill="#ecd2ad" />
      <circle cx="310" cy="132" r="5" fill="#ecd2ad" />

      {/* skyline */}
      {city.map((b, i) => (
        <g key={i}>
          <rect x={b.x} y={b.top} width={b.w} height={600 - b.top} fill="#08030f" />
          {b.antenna && <rect x={b.x + b.w / 2 - 1} y={b.top - 22} width="2" height="22" fill="#08030f" />}
          {b.antenna && <circle cx={b.x + b.w / 2} cy={b.top - 23} r="2.2" fill="#E50914" />}
          {b.windows.map((w, j) => (
            <rect key={j} x={w.x} y={w.y} width="4" height="6" fill={w.c} opacity="0.85" />
          ))}
        </g>
      ))}

      <rect width="400" height="600" fill={`url(#${id('fade')})`} />

      {/* neon title */}
      <g filter={`url(#${id('neon')})`}>
        <text x="200" y="292" textAnchor="middle" fontFamily="Cormorant Garamond, Georgia, serif" fontStyle="italic" fontSize="44" fill="#ffd6f6">
          the
        </text>
        <text x="200" y="378" textAnchor="middle" fontFamily="Bebas Neue, Impact, sans-serif" fontSize="104" letterSpacing="6" fill="#ffe3f8" stroke="#FF4FD8" strokeWidth="2">
          NIGHT
        </text>
        <text x="200" y="468" textAnchor="middle" fontFamily="Bebas Neue, Impact, sans-serif" fontSize="104" letterSpacing="6" fill="#ffe3f8" stroke="#FF4FD8" strokeWidth="2">
          SHIFT
        </text>
      </g>

      <OriginalMark color="#ffd6f6" />
      <text x="200" y="72" textAnchor="middle" fontFamily="Bebas Neue, Impact, sans-serif" fontSize="14" letterSpacing="5" fill="#ffd6f6" opacity="0.9">
        THE TIMELINE SLEEPS. HE DOESN’T.
      </text>
      <text x="200" y="512" textAnchor="middle" fontFamily="Bebas Neue, Impact, sans-serif" fontSize="14" letterSpacing="7" fill="#FFD27A">
        OPEN LATE · ALL SEASON
      </text>

      <Billing y={548} color="#ffd6f6" date="AFTER DARK · NOW STREAMING" />
    </PosterSvg>
  );
}
