import { motion } from 'framer-motion';
import { Bell, BellRing, Camera, Compass, Crown, TrendingUp, Trophy } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import { comingSoon } from '../../data/comingSoon';
import { useLibrary } from '../../lib/LibraryProvider';
import { seasonLabel } from '../../config/site';
import { cn } from '../../lib/utils';

const ICONS = { TrendingUp, Compass, Camera, Trophy, Crown };

export default function ComingSoon() {
  return (
    <section id="coming-soon" aria-labelledby="coming-title" className="relative bg-ink py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-10 lg:px-14">
        <SectionHeading
          id="coming-title"
          eyebrow="Upcoming Productions"
          title="Coming Soon: The Next Chapter"
          subtitle={`Greenlit for ${seasonLabel.toLowerCase().replace(/^a /, 'the ')}. Tap “Remind Me” and we’ll keep the bell ringing.`}
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {comingSoon.map((item, i) => (
            <ComingCard key={item.id} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ComingCard({ item, index }) {
  const { reminders } = useLibrary();
  const on = reminders.has(item.id);
  const Icon = ICONS[item.icon] ?? Crown;

  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.8, delay: (index % 3) * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        'group relative isolate flex min-h-[260px] flex-col justify-end overflow-hidden rounded-2xl border border-white/10 p-6 transition-all duration-500 hover:-translate-y-1 hover:border-white/25 sm:p-7',
        item.featured && 'sm:col-span-2 lg:min-h-[300px]',
      )}
      style={{ boxShadow: `0 30px 80px -40px ${item.glow}` }}
    >
      {/* art */}
      <div aria-hidden="true" className={cn('absolute inset-0 -z-20 bg-gradient-to-br opacity-80 transition duration-700 group-hover:scale-105 group-hover:opacity-100', item.gradient)} />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgba(8,8,8,0.97)_15%,rgba(8,8,8,0.55)_55%,rgba(8,8,8,0.15))]" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 opacity-30 [background:repeating-linear-gradient(115deg,rgba(255,255,255,0.05)_0_1px,transparent_1px_22px)]" />
      <Icon
        aria-hidden="true"
        strokeWidth={0.8}
        className="absolute -top-6 -right-6 -z-10 h-48 w-48 text-white/15 transition duration-700 group-hover:scale-110 group-hover:rotate-6 sm:h-56 sm:w-56"
        style={{ filter: `drop-shadow(0 0 30px ${item.glow})` }}
      />

      <div className="mb-auto flex items-center gap-2">
        <span className="rounded-sm bg-flix px-2 py-0.5 font-display text-xs tracking-[0.2em] text-white">COMING SOON</span>
        <span className="text-[11px] tracking-[0.2em] text-white/70 uppercase">{item.genre}</span>
      </div>

      <h3 className={cn('mt-16 font-display leading-[0.95] tracking-wide text-white', item.featured ? 'text-5xl sm:text-6xl' : 'text-4xl')}>{item.title}</h3>
      <p className={cn('mt-2 text-sm leading-relaxed text-white/75', item.featured && 'max-w-xl sm:text-base')}>{item.logline}</p>

      <div className="mt-5 flex items-center justify-between gap-3">
        <span className="text-xs text-white/60">
          Premieres <span className="text-gold-light">the next 365 days</span>
        </span>
        <button
          type="button"
          onClick={() => reminders.toggle(item.id)}
          aria-pressed={on}
          className={cn(
            'inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition',
            on ? 'border-gold bg-gold text-black' : 'border-white/30 bg-black/30 text-white hover:border-white',
          )}
        >
          <motion.span key={String(on)} initial={{ rotate: on ? -25 : 0 }} animate={{ rotate: [on ? -25 : 0, on ? 20 : 0, 0] }} transition={{ duration: 0.5 }}>
            {on ? <BellRing className="h-4 w-4" /> : <Bell className="h-4 w-4" />}
          </motion.span>
          {on ? 'Reminder Set' : 'Remind Me'}
        </button>
      </div>
    </motion.article>
  );
}
