/**
 * ─────────────────────────────────────────────────────────────
 *  "PREVIOUSLY ON FAVEZY…" — VERIFIED TWEET ARCHIVE
 * ─────────────────────────────────────────────────────────────
 *  FAVEZYFLIX never invents tweets. Add only posts you have opened
 *  and checked yourself on https://x.com/favezy.
 *
 *  For each tweet, copy the template below into the `tweets` array:
 *
 *  {
 *    episode: 'S01 · E01',              // any label you like
 *    title: 'The Pilot',                // short editorial title (yours, not his)
 *    text: 'Exact tweet text, copied verbatim.',
 *    date: '2025-03-14',                // ISO date the tweet was posted
 *    url: 'https://x.com/favezy/status/1234567890',
 *    image: '/images/tweets/e01.jpg',   // optional: save the image to public/images/tweets/
 *  },
 *
 *  Each verified tweet takes the place of one placeholder card, in order.
 *  Placeholders that are still empty show as "in the vault" cards linking to his profile.
 */

export const tweets = [];

/** Editorial slots shown until verified tweets are added. */
export const placeholderEpisodes = [
  { episode: 'S01 · E01', title: 'The Pilot', mood: 'Where it all started' },
  { episode: 'S01 · E02', title: 'Green Candles Only', mood: 'A market moment' },
  { episode: 'S01 · E03', title: 'The Meme Heard Round the Timeline', mood: 'Peak comedy' },
  { episode: 'S02 · E01', title: 'Alpha Hours', mood: 'Signal over noise' },
  { episode: 'S02 · E04', title: 'The Ratio', mood: 'Fan favourite' },
  { episode: 'S03 · E01', title: 'Season Finale Energy', mood: 'Main character moment' },
];
