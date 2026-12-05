import { AnimatePresence, motion } from 'framer-motion';
import Carousel from '../ui/Carousel';
import SectionHeading from '../ui/SectionHeading';
import MovieCard from '../movies/MovieCard';
import { movies } from '../../data/movies';
import { useLibrary } from '../../lib/LibraryProvider';

export default function Collection({ onOpen }) {
  const { myList } = useLibrary();
  const saved = movies.filter((m) => myList.has(m.id));

  return (
    <section id="collection" aria-labelledby="collection-title" className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden bg-ink pt-24 pb-24 sm:pt-28">
      <div className="px-5 sm:px-10 lg:px-14">
        <SectionHeading
          id="collection-title"
          eyebrow="Now Streaming"
          title="The Favezy Collection"
          subtitle="Top 6 on the timeline today. Six original features, each one inspired by a different side of the main character."
        />
      </div>
      <Carousel label="The Favezy Collection" gap="gap-1 sm:gap-2">
        {movies.map((m, i) => (
          <MovieCard key={m.id} movie={m} rank={i + 1} index={i} onOpen={onOpen} />
        ))}
      </Carousel>

      <AnimatePresence initial={false}>
        {saved.length > 0 && (
          <motion.div
            key="my-list"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="px-5 sm:px-10 lg:px-14">
              <h3 className="font-display text-2xl tracking-wide text-white sm:text-3xl">My List</h3>
              <p className="text-sm text-mute">Saved for later. Stored on this device.</p>
            </div>
            <Carousel label="My List">
              {saved.map((m, i) => (
                <MovieCard key={m.id} movie={m} index={i} onOpen={onOpen} />
              ))}
            </Carousel>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
