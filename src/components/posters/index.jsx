import PosterPrince from './PosterPrince';
import PosterShitposts from './PosterShitposts';
import PosterTrench from './PosterTrench';
import PosterSixFigure from './PosterSixFigure';
import PosterNightShift from './PosterNightShift';
import PosterNextChapter from './PosterNextChapter';

export const posters = {
  prince: PosterPrince,
  shitposts: PosterShitposts,
  trench: PosterTrench,
  sixfigure: PosterSixFigure,
  nightshift: PosterNightShift,
  nextchapter: PosterNextChapter,
};

export function Poster({ name, ...props }) {
  const Comp = posters[name] ?? PosterPrince;
  return <Comp {...props} />;
}
