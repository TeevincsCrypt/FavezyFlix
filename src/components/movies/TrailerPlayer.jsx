import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Pause, Play, RotateCcw, X } from 'lucide-react';
import { Poster } from '../posters';
import Logo from '../ui/Logo';

const BEAT_MS = 2600;

/** A title-card "trailer": the movie's beats play in sequence over its poster art. */
export default function TrailerPlayer({ movie, onClose }) {
  const beats = [...movie.trailer, '__end'];
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const done = index >= beats.length - 1;
  const closeBtn = useRef(null);

  useEffect(() => {
    closeBtn.current?.focus({ preventScroll: true });
  }, []);

  useEffect(() => {
    if (!playing || done) return;
    const t = setTimeout(() => setIndex((i) => i + 1), BEAT_MS);
    return () => clearTimeout(t);
  }, [index, playing, done]);

  const progress = Math.min(1, index / (beats.length - 1));
  const beat = beats[index];

  return (
    <motion.div
      role="region"
      aria-label={`${movie.title} trailer`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="absolute inset-0 z-30 overflow-hidden bg-black"
    >
      <motion.div
        aria-hidden="true"
        className="absolute inset-0"
        initial={{ scale: 1.15 }}
        animate={{ scale: 1.35 }}
        transition={{ duration: BEAT_MS * beats.length / 1000, ease: 'linear' }}
      >
        <Poster name={movie.poster} slice className="h-full w-full opacity-30 blur-[6px]" />
      </motion.div>
      <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_10%,rgba(0,0,0,0.85)_75%)]" />
      {/* letterbox bars */}
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-[9%] bg-black" />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[9%] bg-black" />

      <div className="absolute inset-0 grid place-items-center px-8 text-center" aria-live="polite">
        <AnimatePresence mode="wait">
          {beat === '__end' ? (
            <motion.div key="end" initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.9 }} className="flex flex-col items-center">
              <p className="mb-3 text-xs font-semibold tracking-[0.4em] text-gold">NOW STREAMING ON</p>
              <Logo className="text-5xl sm:text-7xl" />
              <p className="mt-5 font-display text-3xl tracking-wide text-white sm:text-4xl">{movie.title}</p>
            </motion.div>
          ) : (
            <motion.p
              key={index}
              initial={{ opacity: 0, y: 14, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -10, filter: 'blur(6px)' }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-2xl font-display text-4xl leading-tight tracking-wide text-white text-shadow-cinema sm:text-6xl"
            >
              {beat}
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      {/* controls */}
      <div className="absolute inset-x-0 bottom-0 z-10 flex items-center gap-3 p-4 sm:p-5">
        {done ? (
          <button
            type="button"
            onClick={() => {
              setIndex(0);
              setPlaying(true);
            }}
            className="grid h-10 w-10 place-items-center rounded-full bg-white text-black transition hover:scale-105"
            aria-label="Replay trailer"
          >
            <RotateCcw className="h-5 w-5" />
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            className="grid h-10 w-10 place-items-center rounded-full bg-white text-black transition hover:scale-105"
            aria-label={playing ? 'Pause trailer' : 'Play trailer'}
          >
            {playing ? <Pause className="h-5 w-5 fill-current" /> : <Play className="ml-0.5 h-5 w-5 fill-current" />}
          </button>
        )}
        <div className="h-1 flex-1 overflow-hidden rounded-full bg-white/20" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(progress * 100)} aria-label="Trailer progress">
          <motion.div className="h-full bg-flix" animate={{ width: `${progress * 100}%` }} transition={{ duration: 0.6 }} />
        </div>
        <button
          type="button"
          ref={closeBtn}
          onClick={onClose}
          className="grid h-10 w-10 place-items-center rounded-full border border-white/30 bg-black/40 text-white transition hover:border-white"
          aria-label="Close trailer"
        >
          <X className="h-5 w-5" />
        </button>
      </div>
    </motion.div>
  );
}
