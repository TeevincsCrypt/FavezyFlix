import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { AudioProvider, useAudio } from './audio/AudioProvider';
import { LibraryProvider } from './lib/LibraryProvider';
import { RouterProvider, useRouter } from './lib/router';
import PageNav from './components/ui/PageNav';
import ErrorBoundary from './components/ui/ErrorBoundary';
import Loader from './components/sections/Loader';
import Landing from './components/sections/Landing';
import Navbar from './components/sections/Navbar';
import Hero from './components/sections/Hero';
import Collection from './components/sections/Collection';
import CharacterProfile from './components/sections/CharacterProfile';
import BirthdaySpecial from './components/sections/BirthdaySpecial';
import FinalScene from './components/sections/FinalScene';
import Footer from './components/sections/Footer';
import MovieModal from './components/movies/MovieModal';

const PAGE_COMPONENTS = {
  home: ({ openMovie }) => <Hero onMoreInfo={() => openMovie('prince-of-bnb')} />,
  collection: ({ openMovie }) => <Collection onOpen={openMovie} />,
  character: () => <CharacterProfile />,
  birthday: () => <BirthdaySpecial />,
  finale: ({ replay }) => (
    <>
      <FinalScene onReplay={replay} />
      <Footer />
    </>
  ),
};

const pageTransition = {
  initial: { opacity: 0, scale: 1.02, filter: 'blur(8px)' },
  animate: { opacity: 1, scale: 1, filter: 'blur(0px)', transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
  exit: { opacity: 0, scale: 0.98, filter: 'blur(6px)', transition: { duration: 0.35, ease: [0.65, 0, 0.35, 1] } },
};

/** phase: 'loading' → 'landing' → 'show'. In the show, one page (episode) is on screen at a time. */
function Experience() {
  const [phase, setPhase] = useState('loading');
  const [run, setRun] = useState(0); // remounts the show on replay so every animation plays again
  const [movieId, setMovieId] = useState(null);
  const { start } = useAudio();
  const { page, prev, next, go } = useRouter();

  // lock page scroll until the show starts
  useEffect(() => {
    document.body.style.overflow = phase === 'show' ? '' : 'hidden';
  }, [phase]);

  // a dialog never carries over to another page
  useEffect(() => setMovieId(null), [page]);

  // ← / → move between episodes (ignored while typing, in a carousel or with a dialog open)
  useEffect(() => {
    if (phase !== 'show') return;
    const onKey = (e) => {
      if (movieId || e.altKey || e.ctrlKey || e.metaKey) return;
      const t = e.target;
      if (t instanceof HTMLElement && t.closest('input, textarea, [role="region"], [role="dialog"]')) return;
      if (e.key === 'ArrowRight' && next) go(next.id);
      if (e.key === 'ArrowLeft' && prev) go(prev.id);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [phase, movieId, next, prev, go]);

  const finishLoading = useCallback(() => setPhase((p) => (p === 'loading' ? 'landing' : p)), []);

  const play = useCallback(() => {
    start();
    window.scrollTo({ top: 0, behavior: 'instant' });
    setPhase('show');
  }, [start]);

  const replay = useCallback(() => {
    setMovieId(null);
    setPhase('loading');
    setTimeout(() => {
      go('home');
      setRun((r) => r + 1);
    }, 600);
  }, [go]);

  const Page = PAGE_COMPONENTS[page.id];

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[200] focus:rounded focus:bg-white focus:px-4 focus:py-2 focus:text-black"
      >
        Skip to content
      </a>

      <AnimatePresence mode="wait">
        {phase === 'loading' && <Loader key="loader" onDone={finishLoading} />}
        {phase === 'landing' && <Landing key="landing" onPlay={play} />}
      </AnimatePresence>

      {phase === 'show' && (
        <div key={run}>
          <Navbar />
          <main id="main">
            <AnimatePresence mode="wait" initial={false} onExitComplete={() => window.scrollTo({ top: 0, behavior: 'instant' })}>
              <motion.div key={page.id} {...pageTransition}>
                <ErrorBoundary>
                  <Page openMovie={setMovieId} replay={replay} />
                </ErrorBoundary>
              </motion.div>
            </AnimatePresence>
          </main>
          <PageNav />
          <ErrorBoundary silent>
            <MovieModal movieId={movieId} onClose={() => setMovieId(null)} onSwitch={setMovieId} />
          </ErrorBoundary>
        </div>
      )}
    </>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <AudioProvider>
        <LibraryProvider>
          <RouterProvider>
            <Experience />
          </RouterProvider>
        </LibraryProvider>
      </AudioProvider>
    </MotionConfig>
  );
}
