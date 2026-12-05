import { motion } from 'framer-motion';
import { ChevronLeft, Play } from 'lucide-react';
import { PAGES, useRouter } from '../../lib/router';
import { cn } from '../../lib/utils';

/** Netflix-style episode controls: previous, progress dots, "Next Episode". */
export default function PageNav() {
  const { page, index, prev, next, go } = useRouter();

  return (
    <motion.nav
      aria-label="Episodes"
      initial={{ y: 40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.8, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="pointer-events-none fixed inset-x-0 bottom-0 z-40 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:px-6 sm:pb-5"
    >
      <div className="glass-dark pointer-events-auto mx-auto !bg-black/85 flex max-w-3xl items-center gap-2 rounded-2xl p-2 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.9)] sm:gap-4">
        <button
          type="button"
          onClick={() => prev && go(prev.id)}
          disabled={!prev}
          aria-label={prev ? `Previous: ${prev.label}` : 'No previous episode'}
          className="flex h-11 shrink-0 items-center gap-1.5 rounded-xl px-3 text-sm text-white/80 transition hover:bg-white/10 hover:text-white disabled:opacity-30 disabled:hover:bg-transparent"
        >
          <ChevronLeft className="h-5 w-5" />
          <span className="hidden sm:inline">{prev ? prev.label : 'Back'}</span>
        </button>

        <ol className="flex flex-1 items-center justify-center gap-1.5 sm:gap-2" aria-label={`Episode ${index + 1} of ${PAGES.length}`}>
          {PAGES.map((p, i) => (
            <li key={p.id}>
              <button
                type="button"
                onClick={() => go(p.id)}
                aria-label={`Episode ${i + 1}: ${p.label}`}
                aria-current={p.id === page.id ? 'page' : undefined}
                className="group grid h-8 place-items-center px-0.5"
              >
                <span
                  className={cn(
                    'block h-1.5 rounded-full transition-all duration-500',
                    p.id === page.id ? 'w-7 bg-flix sm:w-9' : i < index ? 'w-1.5 bg-gold/80 group-hover:bg-gold' : 'w-1.5 bg-white/25 group-hover:bg-white/60',
                  )}
                />
              </button>
            </li>
          ))}
        </ol>

        {next ? (
          <button
            type="button"
            onClick={() => go(next.id)}
            className="group flex h-11 shrink-0 items-center gap-2 rounded-xl bg-white px-4 text-sm font-semibold text-black transition hover:bg-white/85 active:scale-[0.97]"
          >
            <Play className="h-4 w-4 fill-current" />
            <span className="hidden text-[11px] font-medium tracking-[0.15em] text-black/55 uppercase sm:inline">Next</span>
            <span>{next.label}</span>
          </button>
        ) : (
          <span className="flex h-11 shrink-0 items-center px-4 font-display text-sm tracking-[0.25em] text-gold-light">THE END</span>
        )}
      </div>
    </motion.nav>
  );
}
