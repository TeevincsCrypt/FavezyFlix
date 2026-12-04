import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '../../lib/utils';

/**
 * Horizontal, snap-scrolling row. Native touch scrolling on mobile,
 * arrow buttons + keyboard support on desktop.
 */
export default function Carousel({ children, label, className, itemClassName, gap = 'gap-3 sm:gap-4' }) {
  const ref = useRef(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);

  const update = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    update();
    const el = ref.current;
    if (!el) return;
    el.addEventListener('scroll', update, { passive: true });
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => {
      el.removeEventListener('scroll', update);
      ro.disconnect();
    };
  }, [update]);

  const scrollBy = (dir) => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollBy({ left: dir * el.clientWidth * 0.85, behavior: reduce ? 'auto' : 'smooth' });
  };

  const onKeyDown = (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      scrollBy(1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      scrollBy(-1);
    }
  };

  const items = Array.isArray(children) ? children : [children];

  return (
    <div className={cn('group/carousel relative', className)} role="region" aria-roledescription="carousel" aria-label={label}>
      <div
        ref={ref}
        onKeyDown={onKeyDown}
        className={cn(
          'no-scrollbar flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain scroll-px-5 px-5 pt-4 pb-10 sm:scroll-px-10 sm:px-10 lg:scroll-px-14 lg:px-14',
          gap,
        )}
      >
        {items.map((child, i) => (
          <div key={child?.key ?? i} className={cn('shrink-0 snap-start', itemClassName)}>
            {child}
          </div>
        ))}
      </div>

      {/* edge fades + arrows */}
      <div
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-ink to-transparent transition-opacity sm:w-16',
          canPrev ? 'opacity-100' : 'opacity-0',
        )}
      />
      <div
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-ink to-transparent transition-opacity sm:w-16',
          canNext ? 'opacity-100' : 'opacity-0',
        )}
      />
      <button
        type="button"
        onClick={() => scrollBy(-1)}
        aria-label={`Scroll ${label} left`}
        disabled={!canPrev}
        className="glass-dark absolute top-1/2 left-2 z-10 hidden h-12 w-12 -translate-y-1/2 place-items-center rounded-full text-white opacity-0 transition hover:scale-110 hover:border-gold/60 focus-visible:opacity-100 disabled:!opacity-0 group-hover/carousel:opacity-100 md:grid lg:left-4"
      >
        <ChevronLeft className="h-6 w-6" />
      </button>
      <button
        type="button"
        onClick={() => scrollBy(1)}
        aria-label={`Scroll ${label} right`}
        disabled={!canNext}
        className="glass-dark absolute top-1/2 right-2 z-10 hidden h-12 w-12 -translate-y-1/2 place-items-center rounded-full text-white opacity-0 transition hover:scale-110 hover:border-gold/60 focus-visible:opacity-100 disabled:!opacity-0 group-hover/carousel:opacity-100 md:grid lg:right-4"
      >
        <ChevronRight className="h-6 w-6" />
      </button>
    </div>
  );
}
