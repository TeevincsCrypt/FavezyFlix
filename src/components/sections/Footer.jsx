import Logo from '../ui/Logo';
import { NAV_LINKS } from './Navbar';
import { useRouter } from '../../lib/router';
import { site } from '../../config/site';

export default function Footer() {
  const { go } = useRouter();
  return (
    <footer className="border-t border-white/5 bg-black px-5 pt-12 pb-32 sm:px-10 lg:px-14">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 md:flex-row md:items-start md:justify-between">
        <div className="max-w-sm">
          <Logo className="text-3xl" />
          <p className="mt-4 text-xs leading-relaxed text-mute">
            A one-of-one birthday production for {site.profile.displayName} ({site.profile.handle}). Films, stats and storylines are
            fictional concepts made for entertainment. FAVEZYFLIX is a fan-made tribute and is not affiliated with Netflix, X or BNB Chain.
          </p>
        </div>
        <nav aria-label="Footer">
          <ul className="grid grid-cols-2 gap-x-10 gap-y-2 text-sm text-mute">
            {NAV_LINKS.map((l) => (
              <li key={l.id}>
                <button type="button" onClick={() => go(l.id)} className="transition hover:text-white">
                  {l.label}
                </button>
              </li>
            ))}
            <li>
              <a href={site.profile.xUrl} target="_blank" rel="noopener noreferrer" className="transition hover:text-white">
                {site.profile.handle} on X
              </a>
            </li>
          </ul>
        </nav>
      </div>
      <p className="mx-auto mt-10 max-w-7xl text-[11px] tracking-[0.2em] text-white/25">© {new Date().getFullYear()} FAVEZYFLIX · MADE WITH LOVE FOR THE MAIN CHARACTER</p>
    </footer>
  );
}
