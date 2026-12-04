import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Play, Plus, ThumbsUp, X } from 'lucide-react';
import { Poster } from '../posters';
import { FMark } from '../ui/Logo';
import Button from '../ui/Button';
import TrailerPlayer from './TrailerPlayer';
import { getMovie, movies } from '../../data/movies';
import { useLibrary } from '../../lib/LibraryProvider';
import { useModalBehaviour } from '../../hooks/useModalBehaviour';
import { site } from '../../config/site';
import { cn } from '../../lib/utils';

export default function MovieModal({ movieId, onClose, onSwitch }) {
  const movie = movieId ? getMovie(movieId) : null;
  const open = Boolean(movie);
  const panelRef = useRef(null);
  const scrollRef = useRef(null);
  const [trailer, setTrailer] = useState(false);
  const { myList, liked } = useLibrary();

  // Escape closes the trailer first, then the modal
  const handleClose = useCallback(() => {
    if (trailer) setTrailer(false);
    else onClose();
  }, [trailer, onClose]);
  useModalBehaviour(open, panelRef, handleClose);

  useEffect(() => {
    setTrailer(false);
    scrollRef.current?.scrollTo({ top: 0 });
  }, [movieId]);

  const others = movie ? movies.filter((m) => m.id !== movie.id).slice(0, 3) : [];

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="modal"
          className="fixed inset-0 z-[70] flex items-end justify-center sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          <button type="button" aria-label="Close details" tabIndex={-1} onClick={onClose} className="absolute inset-0 cursor-default bg-black/80 backdrop-blur-md" />

          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="movie-modal-title"
            initial={{ opacity: 0, y: 60, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.97 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex max-h-[94svh] w-full max-w-5xl flex-col overflow-hidden rounded-t-2xl border border-white/10 bg-ink-2 shadow-[0_40px_120px_-20px_rgba(0,0,0,0.9)] sm:rounded-2xl"
          >
            <div ref={scrollRef} className="no-scrollbar overflow-y-auto overscroll-contain">
              {/* ambient backdrop */}
              <div className="relative">
                <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
                  <Poster name={movie.poster} slice className="h-full w-full scale-125 opacity-40 blur-2xl" />
                  <div className="absolute inset-0 bg-gradient-to-b from-ink-2/30 via-ink-2/80 to-ink-2" />
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close"
                  className="absolute top-3 right-3 z-20 grid h-10 w-10 place-items-center rounded-full bg-black/60 text-white backdrop-blur transition hover:rotate-90 hover:bg-black"
                >
                  <X className="h-5 w-5" />
                </button>

                <div className="relative grid gap-6 p-5 pt-12 sm:grid-cols-[minmax(0,260px)_1fr] sm:gap-8 sm:p-8 md:grid-cols-[minmax(0,300px)_1fr]">
                  <motion.div
                    key={movie.id}
                    initial={{ opacity: 0, rotateY: -12, x: -20 }}
                    animate={{ opacity: 1, rotateY: 0, x: 0 }}
                    transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                    className="mx-auto w-[58%] max-w-[300px] sm:w-full"
                    style={{ perspective: 1000 }}
                  >
                    <div className="overflow-hidden rounded-xl ring-1 ring-white/15" style={{ boxShadow: `0 30px 80px -20px ${movie.accent}aa` }}>
                      <Poster name={movie.poster} className="block aspect-[2/3] w-full" />
                    </div>
                  </motion.div>

                  <div className="flex flex-col">
                    <p className="mb-2 flex items-center gap-2 text-[11px] font-semibold tracking-[0.3em] text-white/80">
                      <FMark className="h-4 w-3" /> FAVEZYFLIX ORIGINAL {movie.fictional ? '· FICTION' : 'FILM'}
                    </p>
                    <h2 id="movie-modal-title" className="font-display text-5xl leading-none tracking-wide text-white sm:text-6xl">
                      {movie.title}
                    </h2>

                    <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-white/80">
                      <span className="font-semibold text-emerald-400">{movie.match}% Match</span>
                      <span>{movie.year}</span>
                      <span className="rounded border border-white/40 px-1.5 text-[11px] leading-5 tracking-wider">{movie.rating}</span>
                      <span>{movie.runtime}</span>
                      <span className="rounded border border-white/30 px-1 text-[10px] leading-4 font-semibold">HD</span>
                    </div>

                    <p className="mt-4 font-serif text-xl text-gold-light italic sm:text-2xl">“{movie.tagline}”</p>
                    <p className="mt-3 text-[15px] leading-relaxed text-white/85 sm:text-base">{movie.description}</p>

                    <div className="mt-6 flex flex-wrap items-center gap-3">
                      <Button variant="primary" size="md" onClick={() => setTrailer(true)} data-autofocus>
                        <Play className="h-5 w-5 fill-current" /> Play Trailer
                      </Button>
                      <Button
                        variant="ghost"
                        size="md"
                        onClick={() => myList.toggle(movie.id)}
                        aria-pressed={myList.has(movie.id)}
                        className={cn(myList.has(movie.id) && 'border-gold/60 text-gold-light')}
                      >
                        {myList.has(movie.id) ? <Check className="h-5 w-5" /> : <Plus className="h-5 w-5" />}
                        {myList.has(movie.id) ? 'In My List' : 'My List'}
                      </Button>
                      <button
                        type="button"
                        onClick={() => liked.toggle(movie.id)}
                        aria-pressed={liked.has(movie.id)}
                        aria-label={liked.has(movie.id) ? 'Remove like' : 'I like this'}
                        className={cn(
                          'grid h-11 w-11 place-items-center rounded-full border transition',
                          liked.has(movie.id) ? 'border-gold bg-gold text-black' : 'border-white/30 text-white hover:border-white',
                        )}
                      >
                        <motion.span key={String(liked.has(movie.id))} initial={{ scale: 0.4 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 500, damping: 15 }}>
                          <ThumbsUp className={cn('h-5 w-5', liked.has(movie.id) && 'fill-current')} />
                        </motion.span>
                      </button>
                    </div>

                    <dl className="mt-6 grid gap-2 text-sm">
                      <div>
                        <dt className="inline text-mute">Starring: </dt>
                        <dd className="inline text-white/90">{site.profile.displayName}, the Timeline, and a very supportive group chat</dd>
                      </div>
                      <div>
                        <dt className="inline text-mute">Genres: </dt>
                        <dd className="inline text-white/90">{movie.genres.join(', ')}</dd>
                      </div>
                      <div>
                        <dt className="inline text-mute">This title is: </dt>
                        <dd className="inline text-white/90">{movie.moods.join(', ')}</dd>
                      </div>
                    </dl>
                    {movie.fictional && (
                      <p className="mt-4 rounded-md border border-white/10 bg-white/5 px-3 py-2 text-xs text-mute">
                        A fictional story made for entertainment. Any resemblance to real portfolios is purely cinematic.
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* more like this */}
              <div className="border-t border-white/10 p-5 sm:p-8">
                <h3 className="mb-4 font-display text-2xl tracking-wide text-white">More Like This</h3>
                <div className="grid grid-cols-3 gap-3 sm:gap-5">
                  {others.map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => onSwitch(m.id)}
                      className="group/more overflow-hidden rounded-lg bg-ink-3 text-left ring-1 ring-white/10 transition hover:ring-gold/60"
                    >
                      <Poster name={m.poster} className="block aspect-[2/3] w-full transition duration-700 group-hover/more:scale-105" />
                      <span className="block p-2 text-xs font-semibold text-white/90 sm:text-sm">{m.title}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <AnimatePresence>{trailer && <TrailerPlayer movie={movie} onClose={() => setTrailer(false)} />}</AnimatePresence>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
