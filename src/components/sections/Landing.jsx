import { motion } from 'framer-motion';
import { Headphones, Play } from 'lucide-react';
import ParticleField from '../effects/ParticleField';
import Logo from '../ui/Logo';
import { site } from '../../config/site';

const ease = [0.22, 1, 0.36, 1];

/** "Tonight, the spotlight belongs to one person." Title screen before the show. */
export default function Landing({ onPlay }) {
  return (
    <motion.section
      aria-labelledby="landing-title"
      className="grain fixed inset-0 z-[90] flex flex-col overflow-hidden bg-ink"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.08, filter: 'blur(10px)', transition: { duration: 1.1, ease: [0.65, 0, 0.35, 1] } }}
      transition={{ duration: 1.2 }}
    >
      {/* spotlight cone */}
      <motion.div
        aria-hidden="true"
        className="absolute top-[-10%] left-1/2 h-[120%] w-[160vw] max-w-[1600px] -translate-x-1/2"
        style={{
          background:
            'conic-gradient(from 180deg at 50% 0%, transparent 155deg, rgba(243,217,155,0.13) 172deg, rgba(255,244,214,0.22) 180deg, rgba(243,217,155,0.13) 188deg, transparent 205deg)',
          filter: 'blur(8px)',
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 2.4 }}
      />
      {/* floor pool of light */}
      <motion.div
        aria-hidden="true"
        className="absolute bottom-[-18vh] left-1/2 h-[45vh] w-[90vw] max-w-[1100px] -translate-x-1/2 rounded-[50%] bg-gold/20 blur-[90px]"
        initial={{ opacity: 0, scale: 0.7 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.8, duration: 2.4, ease }}
      />
      <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_35%,rgba(0,0,0,0.85)_100%)]" />
      <ParticleField density={0.6} speed={0.7} />

      <header className="relative z-10 flex items-center justify-between px-5 pt-5 sm:px-10 sm:pt-8">
        <Logo className="text-3xl sm:text-4xl" />
        <span className="hidden items-center gap-2 text-xs tracking-[0.25em] text-white/50 sm:flex">
          <Headphones className="h-4 w-4" /> BEST WITH SOUND ON
        </span>
      </header>

      <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-6 text-center">
        <motion.p
          className="max-w-3xl text-[11px] font-medium tracking-[0.42em] text-balance text-white/75 sm:text-sm"
          initial={{ opacity: 0, y: 12, letterSpacing: '0.7em' }}
          animate={{ opacity: 1, y: 0, letterSpacing: '0.42em' }}
          transition={{ delay: 0.6, duration: 1.6, ease }}
        >
          TONIGHT, THE SPOTLIGHT BELONGS TO ONE PERSON.
        </motion.p>

        <motion.h1
          id="landing-title"
          className="text-gold-shimmer mt-5 font-display text-[clamp(4.8rem,20vw,15rem)] leading-[0.85] tracking-[0.02em] drop-shadow-[0_10px_60px_rgba(214,173,96,0.25)]"
          initial={{ opacity: 0, scale: 0.9, filter: 'blur(20px)' }}
          animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
          transition={{ delay: 1.3, duration: 1.8, ease }}
        >
          {site.profile.displayName.toUpperCase()}
        </motion.h1>

        <motion.p
          className="mt-6 max-w-xl font-serif text-xl leading-snug text-white/85 italic sm:text-3xl"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.4, duration: 1.4, ease }}
        >
          The internet has its characters.
          <br />
          But some people become the entire show.
        </motion.p>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 3.1, duration: 1.1, ease }} className="mt-10">
          <button
            type="button"
            onClick={onPlay}
            autoFocus
            className="group relative inline-flex items-center gap-3 overflow-hidden rounded-md bg-flix px-6 py-4 text-[13px] font-bold tracking-[0.1em] whitespace-nowrap text-white sm:tracking-[0.18em] shadow-[0_20px_70px_-15px_rgba(229,9,20,0.9)] transition-all duration-500 hover:scale-[1.04] hover:shadow-[0_25px_90px_-10px_rgba(229,9,20,1)] sm:px-10 sm:py-5 sm:text-base"
          >
            <span aria-hidden="true" className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-1000 group-hover:translate-x-full" />
            <span className="grid h-8 w-8 place-items-center rounded-full bg-white text-flix">
              <Play className="ml-0.5 h-4 w-4 fill-current" />
            </span>
            PLAY THE BIRTHDAY SPECIAL
          </button>
          <p className="mt-4 flex items-center justify-center gap-2 text-[11px] tracking-[0.2em] text-white/40 sm:hidden">
            <Headphones className="h-3.5 w-3.5" /> BEST WITH SOUND ON
          </p>
        </motion.div>
      </div>

      <motion.p
        className="relative z-10 pb-6 text-center text-[10px] tracking-[0.35em] text-white/30"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3.6, duration: 1 }}
      >
        A FAVEZYFLIX ORIGINAL · PREMIERING NOW
      </motion.p>
    </motion.section>
  );
}
