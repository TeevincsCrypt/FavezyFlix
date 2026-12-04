import { useState } from 'react';
import { Crown } from 'lucide-react';
import { site } from '../../config/site';
import { cn } from '../../lib/utils';

/**
 * Shows the configured profile photo; if none is set (or it fails to load)
 * it renders an original gold monogram crest, so nothing ever looks broken.
 */
export default function Portrait({ className, imgClassName, variant = 'card', priority = false }) {
  const src = site.profile.image;
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const showImage = src && !failed;

  return (
    <div className={cn('relative overflow-hidden', className)}>
      {showImage && (
        <img
          src={src}
          alt={`${site.profile.displayName} (${site.profile.handle})`}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          fetchPriority={priority ? 'high' : 'auto'}
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className={cn(
            'h-full w-full object-cover transition-opacity duration-700',
            loaded ? 'opacity-100' : 'opacity-0',
            imgClassName,
          )}
        />
      )}
      {(!showImage || !loaded) && <Crest variant={variant} />}
    </div>
  );
}

function Crest({ variant }) {
  const big = variant === 'hero';
  if (variant === 'avatar') {
    return (
      <div
        role="img"
        aria-label={`${site.profile.displayName} monogram`}
        className="absolute inset-0 grid place-items-center bg-[radial-gradient(circle_at_50%_35%,#3a2a10,#0b0906)]"
      >
        <span className="font-serif text-[0.95em] leading-none font-semibold text-gold italic">DF</span>
      </div>
    );
  }
  return (
    <div
      role="img"
      aria-label={`${site.profile.displayName} monogram`}
      className="absolute inset-0 grid place-items-center"
      style={{
        background:
          'radial-gradient(circle at 50% 42%, rgba(214,173,96,0.35), rgba(214,173,96,0.06) 38%, transparent 62%), radial-gradient(circle at 50% 120%, rgba(229,9,20,0.25), transparent 55%), #0b0906',
      }}
    >
      <div className={cn('relative grid place-items-center', big ? 'aspect-square w-[min(62vw,520px)]' : 'aspect-square w-[78%] max-w-[340px]')}>
        <div className="absolute inset-0 animate-rays rounded-full border border-gold/25 [background:repeating-conic-gradient(from_0deg,rgba(214,173,96,0.10)_0deg_3deg,transparent_3deg_12deg)]" />
        <div className="absolute inset-[9%] rounded-full border border-gold/35" />
        <div className="absolute inset-[16%] rounded-full border border-dashed border-gold/20" />
        <div className="relative flex flex-col items-center">
          <Crown className={cn('text-gold drop-shadow-[0_0_18px_rgba(214,173,96,0.7)]', big ? 'mb-2 h-14 w-14 sm:h-20 sm:w-20' : 'mb-1 h-9 w-9')} strokeWidth={1.4} />
          <span className={cn('font-serif text-gold leading-none font-semibold italic', big ? 'text-[clamp(5rem,16vw,11rem)]' : 'text-7xl')}>DF</span>
          <span className={cn('mt-2 font-display tracking-[0.5em] text-gold-light/80', big ? 'text-sm sm:text-lg' : 'text-[10px]')}>
            {site.profile.handle.toUpperCase()}
          </span>
        </div>
      </div>
    </div>
  );
}
