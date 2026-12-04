import confetti from 'canvas-confetti';

const COLORS = ['#D6AD60', '#F3D99B', '#FFF4D6', '#E50914', '#ffffff'];

/** A cinematic two-cannon confetti burst in the FAVEZYFLIX palette. */
export function fireConfetti() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const base = { colors: COLORS, ticks: 260, gravity: 0.9, scalar: 1.05, disableForReducedMotion: true, zIndex: 60 };
  confetti({ ...base, particleCount: 90, angle: 60, spread: 65, origin: { x: 0, y: 0.75 }, startVelocity: 55 });
  confetti({ ...base, particleCount: 90, angle: 120, spread: 65, origin: { x: 1, y: 0.75 }, startVelocity: 55 });
  setTimeout(() => {
    confetti({ ...base, particleCount: 120, spread: 110, origin: { x: 0.5, y: 0.35 }, startVelocity: 35, shapes: ['circle', 'square'] });
  }, 380);
}
