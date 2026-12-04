import { motion } from 'framer-motion';
import { CalendarDays, ExternalLink, Lock, Quote } from 'lucide-react';
import { useState } from 'react';
import Carousel from '../ui/Carousel';
import SectionHeading from '../ui/SectionHeading';
import Portrait from '../ui/Portrait';
import { placeholderEpisodes, tweets } from '../../data/tweets';
import { site } from '../../config/site';
import { cn, formatDate } from '../../lib/utils';

/** Verified tweets fill the slots in order; any slots left over stay as "vault" cards. */
function buildArchive() {
  const verified = tweets.filter((t) => t && t.text && t.date);
  const slots = placeholderEpisodes.slice(verified.length).map((p) => ({ ...p, placeholder: true }));
  return [...verified, ...slots];
}

export default function TimelineArchive() {
  const items = buildArchive();
  const hasVerified = tweets.length > 0;

  return (
    <section id="archive" aria-labelledby="archive-title" className="relative bg-ink pt-10 sm:pt-14">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-64 bg-[radial-gradient(ellipse_at_top,rgba(229,9,20,0.10),transparent_70%)]" />
      <div className="relative px-5 sm:px-10 lg:px-14">
        <SectionHeading
          id="archive-title"
          eyebrow="The Timeline Archive"
          title="Previously on Favezy…"
          subtitle="Selected moments from the timeline, the episodes that set up this season."
        />
        {import.meta.env.DEV && !hasVerified && (
          <p className="-mt-2 mb-2 max-w-2xl rounded-md border border-dashed border-gold/40 bg-gold/5 px-3 py-2 text-xs text-gold-light">
            Developer note (only visible in dev): add verified tweets in <code className="font-mono">src/data/tweets.js</code>. Each one replaces a vault card below.
          </p>
        )}
      </div>

      <Carousel label="Previously on Favezy">
        {items.map((item, i) =>
          item.placeholder ? <VaultCard key={item.episode} item={item} index={i} /> : <TweetCard key={item.url || i} tweet={item} index={i} />,
        )}
      </Carousel>
    </section>
  );
}

function CardShell({ children, index, className }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, delay: Math.min(index, 5) * 0.07, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        'group relative flex h-full w-[290px] flex-col overflow-hidden rounded-xl border border-white/10 bg-ink-2 transition-all duration-500 hover:-translate-y-1.5 hover:border-gold/40 hover:shadow-[0_30px_60px_-30px_rgba(214,173,96,0.45)] sm:w-[360px]',
        className,
      )}
    >
      {children}
    </motion.article>
  );
}

function TweetCard({ tweet, index }) {
  const [imgOk, setImgOk] = useState(Boolean(tweet.image));
  return (
    <CardShell index={index}>
      <div className="relative aspect-video overflow-hidden bg-ink-3">
        {imgOk ? (
          <img
            src={tweet.image}
            alt={`Image from the tweet: ${tweet.title}`}
            loading="lazy"
            decoding="async"
            onError={() => setImgOk(false)}
            className="h-full w-full object-cover transition duration-1000 group-hover:scale-105"
          />
        ) : (
          <div className="grid h-full w-full place-items-center bg-[radial-gradient(circle_at_30%_20%,rgba(214,173,96,0.25),transparent_60%),radial-gradient(circle_at_80%_90%,rgba(229,9,20,0.25),transparent_55%)]">
            <Quote className="h-12 w-12 text-gold/70" strokeWidth={1.2} />
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-ink-2 via-transparent to-transparent" />
        <span className="absolute top-3 left-3 rounded-sm bg-black/70 px-2 py-1 font-display text-xs tracking-[0.2em] text-gold-light backdrop-blur">
          {tweet.episode || `EPISODE ${index + 1}`}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-2xl tracking-wide text-white">{tweet.title}</h3>
        <div className="mt-3 flex items-center gap-2.5">
          <Portrait className="h-8 w-8 rounded-full" variant="avatar" />
          <div className="leading-tight">
            <p className="text-sm font-semibold text-white">{site.profile.displayName}</p>
            <p className="text-xs text-mute">{site.profile.handle}</p>
          </div>
        </div>
        <blockquote className="mt-3 flex-1 text-[15px] leading-relaxed whitespace-pre-line text-white/90">{tweet.text}</blockquote>
        <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3 text-xs text-mute">
          <time dateTime={tweet.date} className="flex items-center gap-1.5">
            <CalendarDays className="h-3.5 w-3.5" /> {formatDate(tweet.date)}
          </time>
          {tweet.url && (
            <a href={tweet.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-gold-light transition hover:text-gold">
              View on X <ExternalLink className="h-3.5 w-3.5" />
            </a>
          )}
        </div>
      </div>
    </CardShell>
  );
}

function VaultCard({ item, index }) {
  return (
    <CardShell index={index}>
      <div className="relative aspect-video overflow-hidden bg-[#0d0d0d]">
        {/* "archive footage" texture */}
        <div aria-hidden="true" className="absolute inset-0 opacity-40 [background:repeating-linear-gradient(0deg,rgba(255,255,255,0.05)_0_1px,transparent_1px_3px)]" />
        <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(214,173,96,0.18),transparent_60%)]" />
        <div aria-hidden="true" className="animate-scan absolute inset-x-0 h-1/3 bg-gradient-to-b from-transparent via-white/[0.06] to-transparent" />
        <div className="absolute inset-0 grid place-items-center">
          <div className="flex flex-col items-center gap-2 text-center">
            <span className="grid h-12 w-12 place-items-center rounded-full border border-gold/40 bg-black/50 text-gold">
              <Lock className="h-5 w-5" />
            </span>
            <span className="font-display text-sm tracking-[0.35em] text-gold-light/90">IN THE VAULT</span>
          </div>
        </div>
        <span className="absolute top-3 left-3 rounded-sm bg-black/70 px-2 py-1 font-display text-xs tracking-[0.2em] text-gold-light">{item.episode}</span>
        <span className="absolute top-3 right-3 text-[10px] tracking-[0.25em] text-white/40">REC ●</span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-[11px] font-semibold tracking-[0.25em] text-mute uppercase">{item.mood}</p>
        <h3 className="mt-1 font-display text-2xl tracking-wide text-white">{item.title}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-white/70">
          This episode is being restored from the archive. Catch the original broadcast live on the timeline.
        </p>
        <a
          href={site.profile.xUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex items-center gap-1.5 self-start rounded-md border border-white/15 px-3 py-2 text-xs font-semibold text-white transition hover:border-gold/60 hover:text-gold-light"
        >
          Watch on X · {site.profile.handle} <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>
    </CardShell>
  );
}
