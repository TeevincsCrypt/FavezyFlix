/**
 * ─────────────────────────────────────────────────────────────
 *  FAVEZYFLIX — SITE CONFIGURATION
 *  Everything personal lives here. Edit this file to personalise
 *  the experience; no component code needs to change.
 * ─────────────────────────────────────────────────────────────
 */

export const site = {
  brand: 'FAVEZYFLIX',

  profile: {
    displayName: 'Dr. Favezy',
    handle: '@favezy',
    title: 'Prince of BNB',
    xUrl: 'https://x.com/favezy',

    /**
     * Profile photo (portrait orientation works best, ~1200px tall).
     * 1. Save a photo you have permission to use to: public/images/favezy.jpg
     * 2. Change this value to '/images/favezy.jpg'
     * While this is null, an original gold monogram crest is shown instead,
     * so no image ever appears broken.
     */
    image: null,

    /**
     * Short biography shown in "Meet the Main Character".
     * Written from the themes of this project. Swap in lines from his
     * public X bio if you'd like it word-for-word.
     */
    bio: [
      'Known across the timeline as Dr. Favezy, @favezy calls the BNB corner of crypto Twitter home: the place where market talk and memes share the same feed.',
      'Part commentator, part comedian, full-time main character. If the timeline were a show, he would be the reason people stay tuned for the next episode.',
    ],

    knownFor: ['Crypto', 'BNB Chain', 'Memes', 'The Timeline', 'Shitposting'],
  },

  birthday: {
    /**
     * The age he is turning. Used in "SEASON [NEXT AGE]: THE BIRTHDAY SPECIAL".
     * Leave as null to show "A NEW SEASON" instead of a number.
     */
    nextAge: null,
  },

  music: {
    /**
     * Optional licensed soundtrack, e.g. '/audio/theme.mp3' (put the file in public/audio/).
     * When null, FAVEZYFLIX plays its own original score, synthesised live in the browser.
     */
    src: null,
  },
};

export const seasonLabel = site.birthday.nextAge
  ? `SEASON ${site.birthday.nextAge}`
  : 'A NEW SEASON';
