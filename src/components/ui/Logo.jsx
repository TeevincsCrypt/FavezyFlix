import { cn } from '../../lib/utils';

/** FAVEZYFLIX wordmark: condensed red type with a fine gold underline. */
export default function Logo({ className, as: Tag = 'span', underline = true }) {
  return (
    <Tag className={cn('relative inline-flex flex-col items-center leading-none select-none', className)}>
      <span
        className="font-display tracking-[0.04em] text-transparent"
        style={{
          backgroundImage: 'linear-gradient(180deg, #ff3b45 0%, #E50914 55%, #9a050d 100%)',
          WebkitBackgroundClip: 'text',
          backgroundClip: 'text',
          filter: 'drop-shadow(0 2px 12px rgba(229, 9, 20, 0.35))',
        }}
      >
        FAVEZYFLIX
      </span>
      {underline && (
        <span aria-hidden="true" className="mt-[0.08em] h-px w-full bg-gradient-to-r from-transparent via-gold to-transparent opacity-80" />
      )}
    </Tag>
  );
}

/** Compact "F" mark used for badges. */
export function FMark({ className }) {
  return (
    <svg viewBox="0 0 24 32" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id="fmark-g" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ff3b45" />
          <stop offset="1" stopColor="#b20710" />
        </linearGradient>
      </defs>
      <path d="M3 1h18v6H10v6h9v6h-9v12H3z" fill="url(#fmark-g)" />
      <path d="M3 31h7l-7 2z" fill="#D6AD60" />
    </svg>
  );
}
