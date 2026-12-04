import { useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const LETTERS = 'FAVEZYFLIX'.split('');

/** Cinematic logo ident. Click/tap or any key skips it. */
export default function Loader({ onDone }) {
  const reduce = useReducedMotion();

  useEffect(() => {
    const t = setTimeout(onDone, reduce ? 900 : 3600);
    const skip = (e) => {
      if (e.key === 'Tab') return;
      onDone();
    };
    window.addEventListener('keydown', skip);
    return () => {
      clearTimeout(t);
      window.removeEventListener('keydown', skip);
    };
  }, [onDone, reduce]);

  return (
    <motion.div
      className="fixed inset-0 z-[100] grid cursor-pointer place-items-center overflow-hidden bg-ink"
      onClick={onDone}
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.8, ease: 'easeInOut' } }}
      role="status"
      aria-label="Loading FAVEZYFLIX"
    >
      {/* red under-glow */}
      <motion.div
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 h-[40vh] w-[80vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-flix/30 blur-[120px]"
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: [0, 0.9, 0.5], scale: [0.6, 1.1, 1] }}
        transition={{ duration: 2.6, ease: 'easeOut' }}
      />

      <motion.div
        className="relative"
        initial={{ scale: 1 }}
        animate={{ scale: reduce ? 1 : [1, 1, 1.08] }}
        transition={{ duration: 3.6, times: [0, 0.7, 1], ease: 'easeIn' }}
      >
        <h1 className="flex font-display text-[clamp(3.6rem,15vw,11rem)] leading-none tracking-[0.04em]" aria-label="FAVEZYFLIX">
          {LETTERS.map((l, i) => (
            <motion.span
              key={i}
              aria-hidden="true"
              initial={{ opacity: 0, y: 40, scaleY: 1.6, filter: 'blur(14px)' }}
              animate={{ opacity: 1, y: 0, scaleY: 1, filter: 'blur(0px)' }}
              transition={{ delay: 0.25 + i * 0.075, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="inline-block text-transparent"
              style={{
                backgroundImage: 'linear-gradient(180deg, #ff3b45 0%, #E50914 55%, #8f040b 100%)',
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
                textShadow: '0 0 60px rgba(229,9,20,0.35)',
              }}
            >
              {l}
            </motion.span>
          ))}
        </h1>

        {/* light sweep across the wordmark */}
        {!reduce && (
          <motion.span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 w-1/4 -skew-x-12 bg-gradient-to-r from-transparent via-white/45 to-transparent mix-blend-overlay"
            initial={{ left: '-30%' }}
            animate={{ left: '120%' }}
            transition={{ delay: 1.35, duration: 1.1, ease: 'easeInOut' }}
          />
        )}

        <motion.div
          aria-hidden="true"
          className="mx-auto mt-3 h-px bg-gradient-to-r from-transparent via-gold to-transparent"
          initial={{ width: 0, opacity: 0 }}
          animate={{ width: '100%', opacity: 1 }}
          transition={{ delay: 1.2, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        />
        <motion.p
          className="mt-4 text-center text-[10px] font-medium tracking-[0.6em] text-gold-light/80 sm:text-xs"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.7, duration: 1 }}
        >
          A BIRTHDAY ORIGINAL
        </motion.p>
      </motion.div>

      <motion.div
        aria-hidden="true"
        className="absolute bottom-0 left-0 h-[2px] bg-flix"
        initial={{ width: '0%' }}
        animate={{ width: '100%' }}
        transition={{ duration: reduce ? 0.9 : 3.5, ease: 'linear' }}
      />
      <p className="absolute bottom-6 text-[10px] tracking-[0.3em] text-white/30">TAP TO SKIP</p>
    </motion.div>
  );
}
