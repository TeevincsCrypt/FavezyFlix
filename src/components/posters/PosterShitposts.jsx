import { Billing, OriginalMark, PosterSvg, useSvgIds } from './shared';

const BURST = Array.from({ length: 24 }, (_, i) => i * 15);

function Bubble({ x, y, w, text, rotate = 0, flip = false }) {
  const h = 40;
  const tail = flip ? `M${w - 26} ${h} l10 16 l-2 -16 z` : `M20 ${h} l-8 16 l18 -16 z`;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate})`}>
      <rect width={w} height={h} rx="20" fill="#FFF4D6" stroke="#111" strokeWidth="3" />
      <path d={tail} fill="#FFF4D6" stroke="#111" strokeWidth="3" strokeLinejoin="round" />
      <rect x="4" y={h - 6} width={w - 8} height="5" fill="#FFF4D6" />
      <text x={w / 2} y="28" textAnchor="middle" fontFamily="Bebas Neue, Impact, sans-serif" fontSize="24" letterSpacing="1.5" fill="#111">
        {text}
      </text>
    </g>
  );
}

export default function PosterShitposts({ className, slice }) {
  const id = useSvgIds('shit');
  return (
    <PosterSvg label="Poster: 99% Shitposts" slice={slice} className={className}>
      <defs>
        <linearGradient id={id('bg')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ff2a35" />
          <stop offset="0.6" stopColor="#E50914" />
          <stop offset="1" stopColor="#6b0006" />
        </linearGradient>
        <pattern id={id('dots')} width="11" height="11" patternUnits="userSpaceOnUse">
          <circle cx="5.5" cy="5.5" r="2.4" fill="#FFD400" />
        </pattern>
        <radialGradient id={id('dotMask')} cx="50%" cy="38%" r="60%">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.6" stopColor="#fff" stopOpacity="0.35" />
          <stop offset="1" stopColor="#fff" stopOpacity="0.9" />
        </radialGradient>
        <mask id={id('mask')}>
          <rect width="400" height="600" fill={`url(#${id('dotMask')})`} />
        </mask>
      </defs>

      <rect width="400" height="600" fill={`url(#${id('bg')})`} />
      <g transform="translate(200 240)">
        {BURST.map((deg, i) => (
          <polygon key={deg} points="0,0 -40,-640 40,-640" fill={i % 2 ? '#b8000a' : '#ff3b45'} opacity="0.35" transform={`rotate(${deg})`} />
        ))}
      </g>
      <rect width="400" height="600" fill={`url(#${id('dots')})`} mask={`url(#${id('mask')})`} opacity="0.55" />

      {/* 99% */}
      <g transform="rotate(-8 200 250)">
        <text x="208" y="318" textAnchor="middle" fontFamily="Bebas Neue, Impact, sans-serif" fontSize="238" fill="#111">
          99%
        </text>
        <text x="200" y="310" textAnchor="middle" fontFamily="Bebas Neue, Impact, sans-serif" fontSize="238" fill="#FFF4D6" stroke="#111" strokeWidth="4">
          99%
        </text>
      </g>

      <Bubble x={28} y={96} w={72} text="GM" rotate={-8} />
      <Bubble x={292} y={110} w={84} text="SER…" rotate={7} flip />
      <Bubble x={282} y={322} w={92} text="LMAO" rotate={-5} flip />
      <Bubble x={22} y={330} w={98} text="WAGMI?" rotate={6} />

      {/* title strip */}
      <g transform="rotate(-3 200 440)">
        <rect x="-20" y="392" width="440" height="96" fill="#FFD400" />
        <rect x="-20" y="392" width="440" height="96" fill="none" stroke="#111" strokeWidth="4" />
        <text x="200" y="472" textAnchor="middle" fontFamily="Bebas Neue, Impact, sans-serif" fontSize="94" letterSpacing="3" fill="#111">
          SHITPOSTS
        </text>
      </g>
      <text x="200" y="520" textAnchor="middle" fontFamily="Bebas Neue, Impact, sans-serif" fontSize="15" letterSpacing="6" fill="#FFF4D6">
        A COMEDY IN 99 PARTS (AND 1% ALPHA)
      </text>

      <OriginalMark color="#FFF4D6" />
      <text x="376" y="34" textAnchor="end" fontFamily="Bebas Neue, Impact, sans-serif" fontSize="12" letterSpacing="2.5" fill="#FFF4D6">
        RATED LOL
      </text>
      <text x="200" y="72" textAnchor="middle" fontFamily="Bebas Neue, Impact, sans-serif" fontSize="14" letterSpacing="4" fill="#FFF4D6" opacity="0.9">
        SOME POST ALPHA. SOME POST MEMES. LEGENDS DO BOTH.
      </text>

      <Billing y={548} color="#FFF4D6" date="NOW STREAMING · NO REFUNDS ON TAKES" />
    </PosterSvg>
  );
}
