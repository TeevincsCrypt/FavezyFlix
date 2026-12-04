import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import Logo from '../ui/Logo';
import AudioControls from '../ui/AudioControls';
import Portrait from '../ui/Portrait';
import { cn, scrollToId } from '../../lib/utils';

export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'collection', label: 'Collection' },
  { id: 'archive', label: 'Previously On' },
  { id: 'character', label: 'Main Character' },
  { id: 'birthday', label: 'Birthday Special' },
  { id: 'coming-soon', label: 'Coming Soon' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('home');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // highlight the section currently on screen
  useEffect(() => {
    const ids = [...NAV_LINKS.map((l) => l.id), 'finale'];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const go = (id) => {
    if (open) {
      // let the mobile menu collapse first, otherwise the layout shift cancels the smooth scroll
      setOpen(false);
      setTimeout(() => scrollToId(id), 420);
    } else {
      scrollToId(id);
    }
  };

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-500',
        scrolled || open ? 'glass-dark border-x-0 border-t-0 shadow-[0_10px_40px_-20px_rgba(0,0,0,0.9)]' : 'border-b border-transparent bg-gradient-to-b from-black/80 to-transparent',
      )}
    >
      <nav aria-label="Main" className="mx-auto flex h-16 items-center gap-6 px-5 sm:px-10 lg:h-[70px] lg:px-14">
        <button type="button" onClick={() => go('home')} aria-label="FAVEZYFLIX, back to top" className="shrink-0">
          <Logo className="text-[28px] sm:text-[32px]" underline={false} />
        </button>

        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((l) => (
            <li key={l.id}>
              <button
                type="button"
                onClick={() => go(l.id)}
                aria-current={active === l.id ? 'true' : undefined}
                className={cn(
                  'relative rounded px-3 py-2 text-sm transition-colors',
                  active === l.id ? 'font-semibold text-white' : 'text-white/70 hover:text-white',
                )}
              >
                {l.label}
                {active === l.id && <motion.span layoutId="nav-underline" className="absolute inset-x-3 -bottom-0.5 h-[2px] rounded bg-flix" />}
              </button>
            </li>
          ))}
        </ul>

        <div className="ml-auto flex items-center gap-3">
          <AudioControls className="hidden sm:flex" />
          <button
            type="button"
            onClick={() => go('character')}
            aria-label="View profile: Meet the main character"
            className="hidden h-9 w-9 overflow-hidden rounded-md ring-1 ring-gold/50 transition hover:ring-gold sm:block"
          >
            <Portrait className="h-full w-full" variant="avatar" />
          </button>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="grid h-10 w-10 place-items-center rounded-md text-white transition hover:bg-white/10 lg:hidden"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-white/10 bg-ink/95 lg:hidden"
          >
            <ul className="flex flex-col px-5 py-4 sm:px-10">
              {NAV_LINKS.map((l, i) => (
                <motion.li key={l.id} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.04 * i }}>
                  <button
                    type="button"
                    onClick={() => go(l.id)}
                    className={cn(
                      'flex w-full items-center justify-between border-b border-white/5 py-3.5 text-left font-display text-2xl tracking-wide transition-colors',
                      active === l.id ? 'text-gold-light' : 'text-white/85 hover:text-white',
                    )}
                  >
                    {l.label}
                    {active === l.id && <span className="h-1.5 w-1.5 rounded-full bg-flix" />}
                  </button>
                </motion.li>
              ))}
            </ul>
            <div className="flex items-center justify-between px-5 pb-5 sm:hidden">
              <span className="text-xs tracking-[0.25em] text-mute">SOUNDTRACK</span>
              <AudioControls alwaysShowSlider />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
