import { motion } from 'framer-motion';
import { Check, Play } from 'lucide-react';
import { Poster } from '../posters';
import { useLibrary } from '../../lib/LibraryProvider';
import { cn } from '../../lib/utils';

export default function MovieCard({ movie, onOpen, rank, index = 0, className }) {
  const { myList } = useLibrary();
  const inList = myList.has(movie.id);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, delay: Math.min(index, 6) * 0.07, ease: [0.22, 1, 0.36, 1] }}
      className={cn('flex items-end', className)}
    >
      {rank && (
        <span
          aria-hidden="true"
          className="-mr-5 select-none font-display text-[150px] leading-[0.72] text-transparent sm:-mr-7 sm:text-[210px]"
          style={{ WebkitTextStroke: '2px rgba(214,173,96,0.75)' }}
        >
          {rank}
        </span>
      )}
      <button
        type="button"
        onClick={() => onOpen(movie.id)}
        aria-label={`${movie.title}: ${movie.genres.join(', ')}. Open details`}
        className="group/card relative block w-[150px] shrink-0 rounded-lg text-left sm:w-[200px] lg:w-[230px]"
      >
        <div
          className="relative aspect-[2/3] overflow-hidden rounded-lg bg-ink-2 ring-1 ring-white/10 transition-all duration-500 ease-[var(--ease-cinema)] group-hover/card:-translate-y-2 group-hover/card:scale-[1.04] group-hover/card:ring-gold/70 group-focus-visible/card:ring-gold"
          style={{ boxShadow: `0 25px 60px -25px ${movie.accent}99` }}
        >
          <Poster name={movie.poster} className="h-full w-full transition-transform duration-[1200ms] ease-[var(--ease-cinema)] group-hover/card:scale-[1.06]" />

          {/* sheen */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-1000 group-hover/card:translate-x-full"
          />

          {/* hover info */}
          <div className="absolute inset-x-0 bottom-0 translate-y-3 bg-gradient-to-t from-black via-black/85 to-transparent p-3 pt-10 opacity-0 transition-all duration-500 group-hover/card:translate-y-0 group-hover/card:opacity-100 group-focus-visible/card:translate-y-0 group-focus-visible/card:opacity-100">
            <div className="mb-1.5 flex items-center gap-2">
              <span className="grid h-8 w-8 place-items-center rounded-full bg-white text-black">
                <Play className="ml-0.5 h-4 w-4 fill-current" />
              </span>
              <span className="text-xs font-semibold text-emerald-400">{movie.match}% Match</span>
            </div>
            <p className="text-[11px] text-white/80">{movie.genres.join(' · ')}</p>
          </div>

          {inList && (
            <span className="absolute top-2 right-2 grid h-7 w-7 place-items-center rounded-full bg-gold text-black shadow-lg" title="In My List">
              <Check className="h-4 w-4" strokeWidth={3} />
              <span className="sr-only">In My List</span>
            </span>
          )}
        </div>
      </button>
    </motion.div>
  );
}
