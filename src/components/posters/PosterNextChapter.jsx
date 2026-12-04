import { Billing, OriginalMark, PosterSvg, useSvgIds } from './shared';

const SUN_RAYS = Array.from({ length: 19 }, (_, i) => -90 + i * 10);

export default function PosterNextChapter({ className, slice }) {
  const id = useSvgIds('next');
  return (
    <PosterSvg label="Poster: The Next Chapter" slice={slice} className={className}>
      <defs>
        <linearGradient id={id('sky')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#070a1c" />
          <stop offset="0.3" stopColor="#2a1d4a" />
          <stop offset="0.52" stopColor="#8e3d63" />
          <stop offset="0.66" stopColor="#F3B26B" />
          <stop offset="0.67" stopColor="#1a0f18" />
          <stop offset="1" stopColor="#050307" />
        </linearGradient>
        <radialGradient id={id('sun')} cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#FFF4D6" />
          <stop offset="0.55" stopColor="#F3D99B" />
          <stop offset="1" stopColor="#F3B26B" />
        </radialGradient>
        <radialGradient id={id('sunGlow')} cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#F3D99B" stopOpacity="0.7" />
          <stop offset="1" stopColor="#F3B26B" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={id('road')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F3D99B" stopOpacity="0.9" />
          <stop offset="1" stopColor="#F3B26B" stopOpacity="0.05" />
        </linearGradient>
        <linearGradient id={id('gold')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFF4D6" />
          <stop offset="0.5" stopColor="#F3D99B" />
          <stop offset="1" stopColor="#D6AD60" />
        </linearGradient>
        <clipPath id={id('above')}>
          <rect width="400" height="402" />
        </clipPath>
      </defs>

      <rect width="400" height="600" fill={`url(#${id('sky')})`} />

      {/* stars fading into dawn */}
      {[
        [40, 60],
        [90, 120],
        [330, 90],
        [370, 160],
        [250, 40],
        [150, 70],
        [60, 200],
      ].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="1.1" fill="#fff" opacity="0.6" />
      ))}

      <g clipPath={`url(#${id('above')})`}>
        <circle cx="200" cy="402" r="190" fill={`url(#${id('sunGlow')})`} />
        <g transform="translate(200 402)" stroke="#FFF4D6" strokeOpacity="0.22" strokeWidth="1.5">
          {SUN_RAYS.map((deg) => (
            <line key={deg} x1="0" y1="-96" x2="0" y2="-300" transform={`rotate(${deg})`} />
          ))}
        </g>
        <circle cx="200" cy="402" r="74" fill={`url(#${id('sun')})`} />
      </g>

      {/* the road ahead */}
      <polygon points="196,402 204,402 290,600 110,600" fill={`url(#${id('road')})`} opacity="0.55" />
      <g stroke="#F3D99B" strokeOpacity="0.12">
        {[420, 445, 480, 530, 590].map((y) => (
          <line key={y} x1="0" y1={y} x2="400" y2={y} />
        ))}
      </g>
      {/* traveller */}
      <g transform="translate(200 470)" fill="#0b0609">
        <circle cx="0" cy="-26" r="4" />
        <path d="M-4 -21 h8 l1.5 13 h-1.5 l-1 10 h-2 l-1 -8 l-1 8 h-2 l-1 -10 h-1.5 z" />
      </g>

      {/* birds */}
      <g fill="none" stroke="#1a0f18" strokeWidth="1.8" strokeLinecap="round">
        <path d="M290 300 q6 -6 12 0 q6 -6 12 0" />
        <path d="M318 280 q4 -4 8 0 q4 -4 8 0" />
        <path d="M268 318 q4 -4 8 0 q4 -4 8 0" />
      </g>

      <OriginalMark color="#FFF4D6" />
      <text x="200" y="128" textAnchor="middle" fontFamily="Cormorant Garamond, Georgia, serif" fontStyle="italic" fontSize="46" fill="#FFF4D6">
        The Next
      </text>
      <text x="200" y="224" textAnchor="middle" fontFamily="Bebas Neue, Impact, sans-serif" fontSize="108" letterSpacing="10" fill={`url(#${id('gold')})`}>
        CHAPTER
      </text>
      <text x="200" y="252" textAnchor="middle" fontFamily="Bebas Neue, Impact, sans-serif" fontSize="14" letterSpacing="6" fill="#FFF4D6" opacity="0.85">
        THE STORY IS FAR FROM OVER.
      </text>

      <Billing y={548} color="#FFF4D6" date="A NEW AGE BEGINS · NOW STREAMING" />
    </PosterSvg>
  );
}
