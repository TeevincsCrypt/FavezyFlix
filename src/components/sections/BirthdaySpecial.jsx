import { motion, useInView } from 'framer-motion';
import { useEffect, useRef } from 'react';
import { PartyPopper } from 'lucide-react';
import Fireworks from '../effects/Fireworks';
import ParticleField from '../effects/ParticleField';
import { fireConfetti } from '../effects/confetti';
import { FMark } from '../ui/Logo';
import Portrait from '../ui/Portrait';
import { CELEBRATE_EVENT } from '../../lib/utils';
import { seasonLabel, site } from '../../config/site';

const ease = [0.22, 1, 0.36, 1];

const MESSAGE = [
  { text: 'Some people spend their time watching the timeline. Others become the reason people keep coming back.' },
  { text: 'Today, the spotlight is yours.', emphasis: true },
  { text: 'May this new chapter bring bigger opportunities, unforgettable experiences, more wins and stories worth telling.' },
  { text: `Happy Birthday, ${site.profile.displayName}.`, headline: true },
  { text: 'The next season starts now.', signoff: true },
];

function AnimatedTitle({ text, className, delay = 0 }) {
  return (
    <span className={className} aria-label={text} role="text">
      {text.split('').map((ch, i) => (
        <motion.span
          key={i}
          aria-hidden="true"
          className="inline-block"
          initial={{ opacity: 0, y: '0.5em', rotateX: -80 }}
          whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ delay: delay + i * 0.035, duration: 0.8, ease }}
          style={{ transformOrigin: '50% 100%' }}
        >
          {ch === ' ' ? ' ' : ch}
        </motion.span>
      ))}
    </span>
  );
}

function GoldAvatar({ className }) {
  return (
    <div className={`relative ${className}`}>
      <div aria-hidden="true" className="absolute -inset-4 rounded-full bg-gold/25 blur-2xl" />
      <div aria-hidden="true" className="animate-rays absolute -inset-[6px] rounded-full [background:conic-gradient(from_0deg,#F3D99B,#9C7A3C,#FFF4D6,#D6AD60,#9C7A3C,#F3D99B)]" />
      <div className="relative h-full w-full rounded-full bg-ink p-[3px]">
        <Portrait variant="card" className="h-full w-full rounded-full" />
      </div>
    </div>
  );
}

export default function BirthdaySpecial() {
  const ref = useRef(null);
  const fireworks = useRef(null);
  const inView = useInView(ref, { amount: 0.35 });
  const firstReveal = useInView(ref, { once: true, amount: 0.45 });

  const party = () => {
    fireConfetti();
    fireworks.current?.burst(7);
  };

  // celebrate on first reveal
  useEffect(() => {
    if (!firstReveal) return;
    const t = setTimeout(party, 700);
    return () => clearTimeout(t);
  }, [firstReveal]);

  // hero "Watch Birthday Special" triggers this
  useEffect(() => {
    window.addEventListener(CELEBRATE_EVENT, party);
    return () => window.removeEventListener(CELEBRATE_EVENT, party);
  }, []);

  return (
    <section id="birthday" ref={ref} aria-labelledby="birthday-title" className="grain relative isolate overflow-hidden bg-[#050403] py-24 sm:py-32">
      {/* cinematic lighting */}
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(214,173,96,0.32),transparent_55%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_110%,rgba(229,9,20,0.22),transparent_50%)]" />
        <div className="absolute top-0 left-1/2 h-full w-[140vw] max-w-[1600px] -translate-x-1/2 [background:conic-gradient(from_180deg_at_50%_0%,transparent_160deg,rgba(255,244,214,0.10)_175deg,rgba(255,244,214,0.16)_180deg,rgba(255,244,214,0.10)_185deg,transparent_200deg)]" />
      </div>
      <ParticleField density={1.3} speed={1.1} maxSize={2.6} className="-z-10" />
      <Fireworks ref={fireworks} active={inView} className="-z-10" />

      <div className="relative mx-auto max-w-5xl px-5 text-center sm:px-10">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-5 inline-flex items-center gap-2 rounded-full border border-gold/30 bg-black/40 px-4 py-1.5 text-[10px] font-semibold tracking-[0.18em] whitespace-nowrap text-gold-light backdrop-blur sm:text-[11px] sm:tracking-[0.3em]"
        >
          <FMark className="h-4 w-3" /> FEATURED EPISODE · PREMIERING NOW
        </motion.p>

        <h2 id="birthday-title" className="font-display leading-[0.88] [perspective:800px]">
          <AnimatedTitle text={`${seasonLabel}:`} className="text-gold-shimmer block text-[clamp(3.2rem,11vw,8rem)] tracking-[0.04em]" />
          <AnimatedTitle text="THE BIRTHDAY SPECIAL" delay={0.35} className="block text-[clamp(2.4rem,8.5vw,6.5rem)] tracking-[0.03em] text-white text-shadow-cinema" />
        </h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 1.1, duration: 1.2 }}
          className="mt-5 font-serif text-xl text-white/80 italic sm:text-3xl"
        >
          Another year older. Another chapter unlocked.
        </motion.p>

        {/* the message */}
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ delay: 0.3, duration: 1.2, ease }}
          className="relative mx-auto mt-14 max-w-3xl rounded-3xl bg-gradient-to-b from-gold/50 via-gold/10 to-gold/30 p-px shadow-[0_50px_120px_-40px_rgba(214,173,96,0.5)]"
        >
          <div className={`glass-dark rounded-[23px] px-6 pb-10 sm:px-14 sm:pb-14 ${site.profile.image ? 'pt-12 sm:pt-14' : 'pt-10 sm:pt-14'}`}>
            {site.profile.image ? (
              <GoldAvatar className="mx-auto mb-9 h-28 w-28 sm:h-32 sm:w-32" />
            ) : (
              <span aria-hidden="true" className="text-gold absolute -top-7 left-1/2 -translate-x-1/2 font-serif text-8xl leading-none">“</span>
            )}
            <div className="space-y-6">
              {MESSAGE.map((line, i) => (
                <motion.p
                  key={i}
                  initial={{ opacity: 0, y: 16, filter: 'blur(6px)' }}
                  whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  viewport={{ once: true, amount: 0.8 }}
                  transition={{ delay: 0.25 + i * 0.18, duration: 1, ease }}
                  className={
                    line.headline
                      ? 'text-gold pt-2 font-serif text-4xl leading-tight font-semibold italic sm:text-6xl'
                      : line.emphasis
                        ? 'font-serif text-2xl text-white italic sm:text-3xl'
                        : line.signoff
                          ? 'font-display text-2xl tracking-[0.25em] text-white sm:text-3xl'
                          : 'font-serif text-xl leading-relaxed text-white/85 sm:text-2xl'
                  }
                >
                  {line.text}
                </motion.p>
              ))}
            </div>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.6, duration: 1 }} className="mt-12">
          <button
            type="button"
            onClick={party}
            className="group inline-flex items-center gap-3 rounded-full bg-gradient-to-b from-gold-light to-gold px-7 py-3.5 text-sm font-bold tracking-[0.15em] text-black shadow-[0_15px_50px_-10px_rgba(214,173,96,0.8)] transition hover:scale-105 hover:brightness-110 active:scale-95"
          >
            <PartyPopper className="h-5 w-5 transition group-hover:rotate-12" /> CELEBRATE AGAIN
          </button>
        </motion.div>
      </div>
    </section>
  );
}
