import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { RotateCcw } from 'lucide-react';
import ParticleField from '../effects/ParticleField';
import Portrait from '../ui/Portrait';
import { site } from '../../config/site';

const ease = [0.22, 1, 0.36, 1];

export default function FinalScene({ onReplay }) {
  const ref = useRef(null);
  const shown = useInView(ref, { once: true, amount: 0.55 });

  return (
    <section id="finale" ref={ref} aria-labelledby="finale-title" className="relative grid min-h-[100svh] place-items-center overflow-hidden bg-black px-6 pt-24 pb-32 text-center">
      <motion.div aria-hidden="true" className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: shown ? 1 : 0 }} transition={{ duration: 4 }}>
        <ParticleField density={0.8} speed={0.45} maxSize={2.4} />
        <div className="absolute top-1/2 left-1/2 h-[60vh] w-[60vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/10 blur-[140px]" />
      </motion.div>

      <div className="relative z-10 flex max-w-4xl flex-col items-center">
        <motion.p
          initial={{ opacity: 0, letterSpacing: '0.8em' }}
          animate={shown ? { opacity: 1, letterSpacing: '0.35em' } : {}}
          transition={{ delay: 0.6, duration: 2.2, ease }}
          className="text-xs font-medium text-white/70 sm:text-base"
        >
          EVERY LEGEND DESERVES A SPECIAL EPISODE.
        </motion.p>

        {site.profile.image && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={shown ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 1.6, duration: 1.8, ease }}
            className="relative mt-10 h-24 w-24 sm:h-28 sm:w-28"
          >
            <div aria-hidden="true" className="absolute -inset-5 rounded-full bg-gold/25 blur-2xl" />
            <div className="relative h-full w-full rounded-full bg-gradient-to-br from-gold-light via-gold to-gold-dark p-[2px]">
              <Portrait variant="card" className="h-full w-full rounded-full" />
            </div>
          </motion.div>
        )}

        <motion.h2
          id="finale-title"
          initial={{ opacity: 0, scale: 0.92, filter: 'blur(18px)' }}
          animate={shown ? { opacity: 1, scale: 1, filter: 'blur(0px)' } : {}}
          transition={{ delay: 2.4, duration: 2, ease }}
          className="text-gold-shimmer mt-8 font-display text-[clamp(3.4rem,12vw,9.5rem)] leading-[0.88] tracking-[0.02em]"
        >
          HAPPY BIRTHDAY,
          <br />
          {site.profile.displayName.toUpperCase()}!
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={shown ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 4.2, duration: 1.6, ease }}
          className="mt-8 font-serif text-xl text-white/85 italic sm:text-3xl"
        >
          “Keep writing the story. The best chapters are still ahead.”
        </motion.p>

        <motion.div initial={{ opacity: 0, y: 14 }} animate={shown ? { opacity: 1, y: 0 } : {}} transition={{ delay: 5.4, duration: 1.2, ease }} className="mt-12">
          <button
            type="button"
            onClick={onReplay}
            className="group inline-flex items-center gap-3 rounded-md border border-gold/60 px-7 py-4 text-sm font-semibold tracking-[0.25em] text-gold-light transition-all duration-500 hover:bg-gold hover:text-black hover:shadow-[0_20px_70px_-15px_rgba(214,173,96,0.9)]"
          >
            <RotateCcw className="h-5 w-5 transition-transform duration-700 group-hover:-rotate-[360deg]" />
            REPLAY THE EXPERIENCE
          </button>
        </motion.div>
      </div>
    </section>
  );
}
