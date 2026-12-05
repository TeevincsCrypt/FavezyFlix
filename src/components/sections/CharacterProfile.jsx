import { animate, motion, useInView, useReducedMotion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { BadgeCheck, ExternalLink } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import Portrait from '../ui/Portrait';
import { seasonLabel, site } from '../../config/site';

const STATS = [
  { label: 'Shitpost Energy', value: 99, display: '99%' },
  { label: 'Timeline Presence', value: 100, display: 'Legendary' },
  { label: 'Main Character Energy', value: 100, display: '100%' },
  { label: 'Meme-to-Alpha Ratio', value: 92, display: 'Perfectly Balanced' },
  { label: 'Next Chapter', loading: true, display: 'Loading…' },
];

export default function CharacterProfile() {
  return (
    <section id="character" aria-labelledby="character-title" className="relative flex min-h-[100svh] items-center overflow-hidden bg-ink pt-28 pb-32 sm:pt-32 sm:pb-36">
      <div aria-hidden="true" className="absolute top-1/3 left-[-10%] h-[50vh] w-[50vw] rounded-full bg-gold/10 blur-[140px]" />
      <div aria-hidden="true" className="absolute right-[-10%] bottom-0 h-[40vh] w-[40vw] rounded-full bg-flix/10 blur-[140px]" />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-12 px-5 sm:px-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16 lg:px-14">
        {/* character card */}
        <motion.div
          initial={{ opacity: 0, x: -40, rotate: -2 }}
          whileInView={{ opacity: 1, x: 0, rotate: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto w-full max-w-sm lg:max-w-none"
        >
          <div className="animate-float-slow relative rounded-2xl bg-gradient-to-b from-gold-light via-gold/60 to-gold-dark/40 p-[1.5px] shadow-[0_40px_100px_-30px_rgba(214,173,96,0.55)]">
            <div className="relative overflow-hidden rounded-[15px] bg-ink-2">
              <Portrait className="aspect-[4/5] w-full" variant="card" />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-transparent" />
              <div className="absolute top-4 left-4 rounded-sm bg-black/60 px-2 py-1 font-display text-xs tracking-[0.3em] text-gold-light backdrop-blur">
                {seasonLabel} · LEAD
              </div>
              <div className="absolute inset-x-0 bottom-0 p-5">
                <p className="font-display text-4xl tracking-wide text-white">{site.profile.displayName}</p>
                <p className="font-serif text-xl text-gold-light italic">{site.profile.title}</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* dossier */}
        <div>
          <SectionHeading eyebrow="Meet the Main Character" title={<span id="character-title">{site.profile.displayName.toUpperCase()}</span>} className="mb-2" />
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="flex flex-wrap items-center gap-x-4 gap-y-2"
          >
            <p className="text-gold font-serif text-2xl italic sm:text-3xl">{site.profile.title}</p>
            <a
              href={site.profile.xUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1 text-sm text-white/85 transition hover:border-gold/60 hover:text-gold-light"
            >
              <BadgeCheck className="h-4 w-4 text-gold" /> {site.profile.handle} <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.25 }}
            className="mt-6 space-y-4 text-base leading-relaxed text-white/80 sm:text-lg"
          >
            {site.profile.bio.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </motion.div>

          <ul className="mt-6 flex flex-wrap gap-2" aria-label="Known for">
            {site.profile.knownFor.map((tag) => (
              <li key={tag} className="glass rounded-full px-3.5 py-1.5 text-xs font-medium tracking-wide text-white/85">
                {tag}
              </li>
            ))}
          </ul>

          <div className="glass mt-10 rounded-2xl p-5 sm:p-7">
            <div className="mb-5 flex items-baseline justify-between gap-4">
              <h3 className="font-display text-2xl tracking-wide text-white sm:text-3xl">Character Stats</h3>
              <span className="text-[10px] tracking-[0.2em] text-mute uppercase">For entertainment only</span>
            </div>
            <div className="grid gap-5">
              {STATS.map((s, i) => (
                <StatBar key={s.label} stat={s} delay={i * 0.12} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function StatBar({ stat, delay }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.8 });
  const reduce = useReducedMotion();
  const [count, setCount] = useState(0);
  const numeric = /^\d+%$/.test(stat.display);

  useEffect(() => {
    if (!inView || !numeric) return;
    if (reduce) {
      setCount(stat.value);
      return;
    }
    const controls = animate(0, stat.value, { duration: 1.8, delay, ease: [0.22, 1, 0.36, 1], onUpdate: (v) => setCount(Math.round(v)) });
    return () => controls.stop();
  }, [inView, numeric, stat.value, delay, reduce]);

  return (
    <div ref={ref}>
      <div className="mb-2 flex items-baseline justify-between gap-3 text-sm">
        <span className="font-medium text-white/90">{stat.label}</span>
        <span className="font-display text-lg tracking-wider text-gold-light">{numeric ? `${count}%` : stat.display}</span>
      </div>
      <div
        className="relative h-2 overflow-hidden rounded-full bg-white/10"
        role={stat.loading ? undefined : 'meter'}
        aria-label={stat.loading ? `${stat.label}: loading` : stat.label}
        aria-valuemin={stat.loading ? undefined : 0}
        aria-valuemax={stat.loading ? undefined : 100}
        aria-valuenow={stat.loading ? undefined : stat.value}
        aria-valuetext={stat.loading ? undefined : stat.display}
      >
        {stat.loading ? (
          <span className="animate-indeterminate absolute inset-y-0 left-0 w-2/5 rounded-full bg-gradient-to-r from-transparent via-gold to-transparent" />
        ) : (
          <motion.span
            className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-flix via-gold to-gold-light shadow-[0_0_18px_rgba(214,173,96,0.6)]"
            initial={{ width: 0 }}
            animate={inView ? { width: `${stat.value}%` } : { width: 0 }}
            transition={{ duration: 1.8, delay, ease: [0.22, 1, 0.36, 1] }}
          />
        )}
      </div>
    </div>
  );
}
