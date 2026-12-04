# FAVEZYFLIX

**A luxury cinematic birthday experience for Dr. Favezy ([@favezy](https://x.com/favezy)).**
A premium streaming-platform-style site: logo ident, title screen, a hero "original", six hand-built movie posters, a timeline archive, a character profile, the Birthday Special episode with fireworks, a Coming Soon slate and a final scene.

Built with React, Vite, Tailwind CSS v4, Framer Motion and Lucide icons. It's a static site with no backend.

## Run it

```bash
npm install
npm run dev       # local dev server
npm run build     # production build → dist/
npm run preview   # serve the production build
```

Deploy the `dist/` folder to any static host (Vercel, Netlify, Cloudflare Pages, GitHub Pages).

## Personalise it (no component code needed)

| What | Where |
| --- | --- |
| Name, handle, title, bio, "known for" tags | `src/config/site.js` → `profile` |
| **Profile photo** | Save it as `public/images/favezy.jpg`, then set `profile.image: '/images/favezy.jpg'` |
| **Age he's turning** ("SEASON 30: THE BIRTHDAY SPECIAL") | `src/config/site.js` → `birthday.nextAge` |
| Soundtrack | `src/config/site.js` → `music.src` (e.g. `'/audio/theme.mp3'` in `public/audio/`) |
| **Verified tweets** ("Previously on Favezy…") | `src/data/tweets.js` |
| Movie titles, taglines, trailer beats | `src/data/movies.js` |
| Coming Soon cards | `src/data/comingSoon.js` |

### Adding tweets

FAVEZYFLIX never invents tweets. Open each tweet on X yourself, then copy its exact text, date and URL into `src/data/tweets.js`, following the template in that file. Each verified tweet takes the place of one "In the vault" placeholder card, in order. Tweet images are optional; put them in `public/images/tweets/`.

### Images

- When no photo is configured, or a photo fails to load, an original gold "DF" monogram crest is shown instead, so a broken image never appears.
- Use only photos you have permission to use. Download them and host them in `public/`; don't hotlink from X.

## Features

- Cinematic loader → title screen → "Play the Birthday Special" (this also starts the music, which browser autoplay rules require).
- **Original score** synthesised live with the Web Audio API, so no audio files or licensing are needed. It has a mute toggle and a volume slider, the volume is saved, and audio pauses when the tab is hidden.
- Six SVG movie posters, each with its own art direction. Snap-scrolling carousels support touch, arrow buttons and the keyboard.
- Movie detail modal with a working **title-card trailer player**, My List, Like and More Like This. List, likes and reminders are saved in `localStorage`.
- Birthday Special episode with per-letter title animation, fireworks (canvas), confetti and a line-by-line message reveal.
- Character stats with animated bars. They're labelled as entertainment, not real measurements.
- Final scene with a timed reveal and **Replay the Experience**, which restarts the whole show.
- Accessibility: a skip link, a focus-trapped modal with Escape to close, visible focus styles, ARIA labels, and `prefers-reduced-motion` support (canvas effects and parallax switch off).
- Performance: self-hosted fonts, canvases that pause offscreen, a device-pixel-ratio cap and a split vendor bundle. Each section has its own error boundary, so one failing section doesn't take the rest of the page down.

## Project structure

```
src/
  config/site.js          ← personal details (edit me)
  data/                   ← movies, tweets, coming soon
  audio/                  ← original score engine + provider
  lib/                    ← helpers, persisted "library" state
  hooks/                  ← localStorage + modal behaviour
  components/
    sections/             ← Loader, Landing, Navbar, Hero, Collection, TimelineArchive,
                            CharacterProfile, BirthdaySpecial, ComingSoon, FinalScene, Footer
    movies/               ← MovieCard, MovieModal, TrailerPlayer
    posters/              ← six hand-built SVG posters
    effects/              ← ParticleField, Fireworks, confetti
    ui/                   ← Logo, Button, Carousel, Portrait, SectionHeading, AudioControls, ErrorBoundary
```

---

FAVEZYFLIX is a fan-made birthday tribute. The film concepts, stats and storylines are fictional and made for entertainment. It is not affiliated with Netflix, X or BNB Chain.
