import { Billing, OriginalMark, PosterSvg, useSvgIds } from './shared';

const RAYS = Array.from({ length: 40 }, (_, i) => i * 9);

export default function PosterPrince({ className, slice }) {
  const id = useSvgIds('prince');
  return (
    <PosterSvg label="Poster: The Prince of BNB" slice={slice} className={className}>
      <defs>
        <radialGradient id={id('bg')} cx="50%" cy="42%" r="70%">
          <stop offset="0" stopColor="#4a320b" />
          <stop offset="0.45" stopColor="#1a1106" />
          <stop offset="1" stopColor="#040404" />
        </radialGradient>
        <linearGradient id={id('gold')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFF4D6" />
          <stop offset="0.35" stopColor="#F3D99B" />
          <stop offset="0.65" stopColor="#D6AD60" />
          <stop offset="1" stopColor="#8a6628" />
        </linearGradient>
        <linearGradient id={id('gem')} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFF4D6" />
          <stop offset="0.5" stopColor="#D6AD60" />
          <stop offset="1" stopColor="#6e4f1c" />
        </linearGradient>
        <radialGradient id={id('halo')} cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#F3D99B" stopOpacity="0.55" />
          <stop offset="1" stopColor="#F3D99B" stopOpacity="0" />
        </radialGradient>
        <filter id={id('glow')} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="6" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <linearGradient id={id('fade')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0.55" stopColor="#040404" stopOpacity="0" />
          <stop offset="1" stopColor="#040404" stopOpacity="0.95" />
        </linearGradient>
      </defs>

      <rect width="400" height="600" fill={`url(#${id('bg')})`} />

      {/* sunburst */}
      <g transform="translate(200 250)" opacity="0.9">
        {RAYS.map((deg) => (
          <polygon key={deg} points="0,0 -9,-620 9,-620" fill="#D6AD60" opacity={deg % 18 === 0 ? 0.08 : 0.035} transform={`rotate(${deg})`} />
        ))}
      </g>
      <circle cx="200" cy="250" r="150" fill={`url(#${id('halo')})`} />
      <circle cx="200" cy="250" r="118" fill="none" stroke="#D6AD60" strokeOpacity="0.35" />
      <circle cx="200" cy="250" r="132" fill="none" stroke="#D6AD60" strokeOpacity="0.16" strokeDasharray="2 6" />
      <circle cx="200" cy="250" r="168" fill="none" stroke="#D6AD60" strokeOpacity="0.08" />

      {/* crown */}
      <g filter={`url(#${id('glow')})`}>
        <path d="M150 196 L143 146 L173 172 L200 132 L227 172 L257 146 L250 196 Z" fill={`url(#${id('gold')})`} />
        <rect x="148" y="196" width="104" height="10" rx="2" fill="#b38a45" />
        {[
          [143, 146],
          [200, 132],
          [257, 146],
        ].map(([cx, cy]) => (
          <circle key={cx} cx={cx} cy={cy} r="5" fill="#FFF4D6" />
        ))}
        <circle cx="200" cy="181" r="5" fill="#E50914" />
      </g>

      {/* faceted gem */}
      <g filter={`url(#${id('glow')})`}>
        <path d="M168 222 L232 222 L262 252 L200 332 L138 252 Z" fill={`url(#${id('gem')})`} />
        <g fill="none" stroke="#5c4115" strokeOpacity="0.55" strokeWidth="1.2">
          <path d="M138 252 L262 252" />
          <path d="M168 222 L182 252 L200 222 L218 252 L232 222" />
          <path d="M182 252 L200 332 L218 252" />
        </g>
        <path d="M168 222 L182 252 L138 252 Z" fill="#FFF4D6" opacity="0.35" />
      </g>

      {/* sparkles */}
      {[
        [110, 190, 1],
        [292, 300, 0.8],
        [300, 175, 0.6],
        [96, 320, 0.7],
      ].map(([x, y, s]) => (
        <path
          key={`${x}${y}`}
          d="M0 -12 L2 -2 L12 0 L2 2 L0 12 L-2 2 L-12 0 L-2 -2 Z"
          fill="#FFF4D6"
          transform={`translate(${x} ${y}) scale(${s})`}
          opacity="0.9"
        />
      ))}

      <rect width="400" height="600" fill={`url(#${id('fade')})`} />

      <OriginalMark color="#F3D99B" />
      <text x="200" y="72" textAnchor="middle" fontFamily="Bebas Neue, Impact, sans-serif" fontSize="14" letterSpacing="5" fill="#D6AD60" opacity="0.9">
        EVERY CHAIN NEEDS A PRINCE.
      </text>

      <text x="200" y="420" textAnchor="middle" fontFamily="Bebas Neue, Impact, sans-serif" fontSize="40" letterSpacing="14" fill="#F3D99B">
        THE PRINCE
      </text>
      <line x1="120" y1="434" x2="280" y2="434" stroke="#D6AD60" strokeOpacity="0.6" />
      <text x="200" y="530" textAnchor="middle" fontFamily="Bebas Neue, Impact, sans-serif" fontSize="124" letterSpacing="4" fill={`url(#${id('gold')})`}>
        OF BNB
      </text>

      <Billing y={556} color="#F3D99B" date="A DOCUMENTARY EVENT · NOW STREAMING" />
    </PosterSvg>
  );
}
