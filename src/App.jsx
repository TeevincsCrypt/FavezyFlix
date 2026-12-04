import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import { AudioProvider, useAudio } from './audio/AudioProvider';
import { LibraryProvider } from './lib/LibraryProvider';
import ErrorBoundary from './components/ui/ErrorBoundary';
import Loader from './components/sections/Loader';
import Landing from './components/sections/Landing';
import Navbar from './components/sections/Navbar';
import Hero from './components/sections/Hero';
import Collection from './components/sections/Collection';
import TimelineArchive from './components/sections/TimelineArchive';
import CharacterProfile from './components/sections/CharacterProfile';
import BirthdaySpecial from './components/sections/BirthdaySpecial';
import ComingSoon from './components/sections/ComingSoon';
import FinalScene from './components/sections/FinalScene';
import Footer from './components/sections/Footer';
import MovieModal from './components/movies/MovieModal';

/** phase: 'loading' → 'landing' → 'show' */
function Experience() {
  const [phase, setPhase] = useState('loading');
  const [run, setRun] = useState(0); // remounts the show on replay so every animation plays again
  const [movieId, setMovieId] = useState(null);
  const { start } = useAudio();

  // lock page scroll until the show starts
  useEffect(() => {
    document.body.style.overflow = phase === 'show' ? '' : 'hidden';
  }, [phase]);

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
      window.scrollTo({ top: 0, behavior: 'instant' });
      setRun((r) => r + 1);
    }, 600);
  }, []);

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
            <ErrorBoundary>
              <Hero onMoreInfo={() => setMovieId('prince-of-bnb')} />
            </ErrorBoundary>
            <ErrorBoundary>
              <Collection onOpen={setMovieId} />
            </ErrorBoundary>
            <ErrorBoundary>
              <TimelineArchive />
            </ErrorBoundary>
            <ErrorBoundary>
              <CharacterProfile />
            </ErrorBoundary>
            <ErrorBoundary>
              <BirthdaySpecial />
            </ErrorBoundary>
            <ErrorBoundary>
              <ComingSoon />
            </ErrorBoundary>
            <ErrorBoundary>
              <FinalScene onReplay={replay} />
            </ErrorBoundary>
          </main>
          <Footer />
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
          <Experience />
        </LibraryProvider>
      </AudioProvider>
    </MotionConfig>
  );
}
