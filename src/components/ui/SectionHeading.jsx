import { motion } from 'framer-motion';
import { cn } from '../../lib/utils';

export default function SectionHeading({ eyebrow, title, subtitle, align = 'left', className, id }) {
  return (
    <motion.header
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className={cn('mb-6 sm:mb-8', align === 'center' && 'text-center', className)}
    >
      {eyebrow && (
        <p className={cn('mb-2 flex items-center gap-3 text-[11px] font-semibold tracking-[0.35em] text-gold uppercase sm:text-xs', align === 'center' && 'justify-center')}>
          <span className="h-px w-8 bg-gold/60" aria-hidden="true" />
          {eyebrow}
          {align === 'center' && <span className="h-px w-8 bg-gold/60" aria-hidden="true" />}
        </p>
      )}
      <h2 id={id} className="font-display text-4xl leading-[0.95] tracking-wide text-white sm:text-5xl lg:text-6xl">
        {title}
      </h2>
      {subtitle && <p className={cn('mt-3 max-w-2xl text-sm text-mute sm:text-base', align === 'center' && 'mx-auto')}>{subtitle}</p>}
    </motion.header>
  );
}
