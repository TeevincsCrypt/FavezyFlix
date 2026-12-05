import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef, useState } from 'react';
import { Info, Play } from 'lucide-react';
import Button from '../ui/Button';
import { FMark } from '../ui/Logo';
import Portrait from '../ui/Portrait';
import ParticleField from '../effects/ParticleField';
import { celebrate, scrollToId } from '../../lib/utils';
import { seasonLabel, site } from '../../config/site';

const ease = [0.22, 1, 0.36, 1];

export default function Hero({ onMoreInfo }) {
  const ref = useRef(null);
  // parallax driven by page scroll, normalised to the hero's height
  const { scrollY } = useScroll();
  const progress = useTransform(scrollY, (v) => Math.min(1, Math.max(0, v / (ref.current?.offsetHeight || window.innerHeight))));
  const artY = useTransform(progress, [0, 1], ['0%', '18%']);
  const artScale = useTransform(progress, [0, 1], [1, 1.08]);
  const contentY = useTransform(progress, [0, 1], [0, 140]);
  const contentOpacity = useTransform(progress, [0, 0.55], [1, 0]);

  const watchSpecial = () => {
    scrollToId('birthday');
    setTimeout(celebrate, 1100);
  };

  return (
    <section id="home" ref={ref} aria-labelledby="hero-title" className="grain relative flex min-h-[100svh] items-end overflow-hidden bg-ink">
      {/* backdrop art */}
      <motion.div aria-hidden="true" style={{ y: artY, scale: artScale }} className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_72%_38%,rgba(214,173,96,0.28),transparent_55%),radial-gradient(ellipse_at_15%_95%,rgba(229,9,20,0.22),transparent_50%)]" />
        {/* light rays */}
        <div className="absolute top-[38%] left-[72%] h-[220vmax] w-[220vmax] -translate-x-1/2 -translate-y-1/2 opacity-60">
          <div className="animate-rays h-full w-full [background:repeating-conic-gradient(from_0deg,rgba(214,173,96,0.07)_0deg_2deg,transparent_2deg_9deg)] [mask-image:radial-gradient(circle,black_8%,transparent_40%)]" />
        </div>
        {site.profile.image ? (
          <AmbientPhoto />
        ) : (
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.8, ease }}
            className="absolute inset-x-0 top-0 h-[52%] md:inset-y-0 md:right-0 md:left-auto md:h-full md:w-[68%] lg:w-[60%]"
          >
            <Portrait
              variant="hero"
              priority
              className="h-full w-full [mask-image:linear-gradient(to_bottom,black_50%,transparent_100%)] md:[mask-image:linear-gradient(to_left,black_45%,transparent_100%),linear-gradient(to_top,transparent_0%,black_35%)] md:[mask-composite:intersect] md:[-webkit-mask-composite:source-in]"
            />
          </motion.div>
        )}
      </motion.div>
      <ParticleField density={0.7} />

      {/* legibility gradients */}
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-ink via-ink/75 to-transparent md:via-ink/50" />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[62%] bg-gradient-to-t from-ink via-ink/90 to-transparent md:h-2/5 md:via-ink/70" />

      {site.profile.image && <FramedPortrait style={{ y: artY }} />}

      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className={`relative z-10 w-full px-5 pb-16 sm:px-10 sm:pb-24 lg:px-14 lg:pt-28 lg:pb-28 ${site.profile.image ? 'pt-[calc(min(56vw,300px)+7.5rem)]' : 'pt-28'}`}
      >
        <div className="max-w-3xl">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8, ease }}
            className="mb-4 flex items-center gap-2.5"
          >
            <FMark className="h-7 w-5" />
            <span className="text-xs font-semibold tracking-[0.42em] text-white/90 sm:text-sm">FAVEZYFLIX ORIGINAL</span>
            <span className="ml-1 rounded-sm border border-gold/50 px-1.5 py-0.5 text-[10px] font-semibold tracking-[0.2em] text-gold-light">SERIES</span>
          </motion.p>

          <motion.h1 id="hero-title" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45, duration: 1.2, ease }} className="font-display leading-[0.82]">
            <span className="block text-[clamp(1.8rem,5.5vw,3.5rem)] tracking-[0.3em] text-white/90">THE PRINCE</span>
            <span className="text-gold block text-[clamp(5.5rem,19vw,13.5rem)] tracking-[0.01em] drop-shadow-[0_10px_50px_rgba(214,173,96,0.25)]">OF BNB</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9, duration: 1 }}
            className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-white/85"
          >
            <span className="flex items-center gap-2 font-semibold">
              <span className="grid h-6 min-w-6 place-items-center rounded-sm bg-flix px-1 font-display text-[11px] leading-none tracking-wider">TOP 1</span>
              #1 in Birthdays Today
            </span>
            <span className="hidden text-white/30 sm:inline">|</span>
            <span className="font-semibold text-emerald-400">99% Match</span>
            <span>2026</span>
            <span className="rounded border border-white/40 px-1.5 text-[11px] leading-5">BDAY</span>
            <span>{seasonLabel.charAt(0) + seasonLabel.slice(1).toLowerCase()}</span>
            <span className="rounded border border-white/30 px-1 text-[10px] leading-4 font-semibold">4K</span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.05, duration: 1, ease }}
            className="mt-5 max-w-xl font-serif text-xl leading-snug text-white/90 italic sm:text-2xl"
          >
            “One timeline. Countless adventures. An entirely new season.”
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.25, duration: 1, ease }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <Button variant="primary" size="lg" onClick={watchSpecial}>
              <Play className="h-6 w-6 fill-current" /> Watch Birthday Special
            </Button>
            <Button variant="ghost" size="lg" onClick={onMoreInfo}>
              <Info className="h-6 w-6" /> More Information
            </Button>
          </motion.div>

          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.6, duration: 1 }} className="mt-6 text-xs text-mute">
            Starring <span className="text-white/90">{site.profile.displayName}</span> · Genres: Crypto, Comedy, Main Character Energy
          </motion.p>
        </div>
      </motion.div>

      {/* scroll cue */}
      <motion.button
        type="button"
        onClick={() => scrollToId('collection')}
        aria-label="Scroll to the Favezy Collection"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2 }}
        className="absolute right-5 bottom-6 z-10 hidden flex-col items-center gap-2 text-[10px] tracking-[0.3em] text-white/50 transition hover:text-white sm:right-10 md:flex lg:right-14"
      >
        SCROLL
        <span className="relative h-10 w-px overflow-hidden bg-white/20">
          <span className="animate-scan absolute inset-x-0 h-1/2 bg-gold" />
        </span>
      </motion.button>
    </section>
  );
}

/** Soft, blurred wash of the photo behind the hero: light, not detail. */
function AmbientPhoto() {
  const [ok, setOk] = useState(true);
  if (!ok) return null;
  return (
    <motion.img
      src={site.profile.image}
      alt=""
      aria-hidden="true"
      decoding="async"
      onError={() => setOk(false)}
      initial={{ opacity: 0 }}
      animate={{ opacity: 0.4 }}
      transition={{ duration: 2.2 }}
      className="absolute inset-x-0 top-0 h-[60%] w-full scale-110 object-cover blur-3xl saturate-150 [mask-image:linear-gradient(to_bottom,black_40%,transparent)] lg:inset-y-0 lg:right-0 lg:left-auto lg:h-full lg:w-[65%] lg:[mask-image:linear-gradient(to_left,black_40%,transparent)]"
    />
  );
}

/** The photo itself, kept close to its native size inside a gold frame. */
function FramedPortrait({ style }) {
  return (
    <motion.div
      style={style}
      className="absolute top-[5.5rem] left-1/2 z-[1] -translate-x-1/2 lg:top-1/2 lg:right-[7%] lg:left-auto lg:translate-x-0 lg:-translate-y-[46%]"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 1.6, ease }}
        className="animate-float-slow relative"
      >
        <div aria-hidden="true" className="absolute -inset-10 rounded-full bg-flix/25 blur-[70px]" />
        <div aria-hidden="true" className="absolute -inset-6 rounded-[40px] bg-gold/20 blur-3xl" />
        <div className="relative rounded-[26px] bg-gradient-to-br from-gold-light via-gold/70 to-gold-dark/60 p-[2px] shadow-[0_40px_120px_-30px_rgba(0,0,0,0.9)]">
          <Portrait priority variant="card" className="aspect-square w-[min(56vw,300px)] rounded-[24px] lg:w-[clamp(320px,28vw,420px)]" />
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-[24px] bg-gradient-to-t from-black/75 via-transparent to-transparent" />
          <p className="absolute inset-x-0 bottom-3 text-center font-display text-xs tracking-[0.45em] text-gold-light sm:bottom-4 sm:text-sm">
            STARRING {site.profile.displayName.toUpperCase()}
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
}
