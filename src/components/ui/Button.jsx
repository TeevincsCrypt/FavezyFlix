import { forwardRef } from 'react';
import { cn } from '../../lib/utils';

const variants = {
  primary:
    'bg-white text-black hover:bg-white/85 shadow-[0_10px_40px_-12px_rgba(255,255,255,0.45)]',
  red: 'bg-flix text-white hover:bg-[#f6121d] shadow-[0_12px_40px_-10px_rgba(229,9,20,0.7)]',
  gold: 'bg-gradient-to-b from-gold-light to-gold text-black hover:brightness-110 shadow-[0_12px_40px_-12px_rgba(214,173,96,0.8)]',
  ghost: 'bg-white/12 text-white hover:bg-white/20 backdrop-blur-md border border-white/10',
  outline: 'border border-gold/50 text-gold-light hover:bg-gold/10 hover:border-gold',
};

const sizes = {
  sm: 'h-9 px-4 text-sm gap-2',
  md: 'h-11 px-6 text-[15px] gap-2.5',
  lg: 'h-13 px-7 text-base gap-3 sm:h-14 sm:px-8 sm:text-lg',
};

const Button = forwardRef(function Button({ variant = 'primary', size = 'md', className, children, ...props }, ref) {
  return (
    <button
      ref={ref}
      type="button"
      className={cn(
        'inline-flex items-center justify-center rounded-md font-semibold whitespace-nowrap transition-all duration-300 ease-[var(--ease-cinema)] active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50',
        variants[variant],
        sizes[size],
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
});

export default Button;
