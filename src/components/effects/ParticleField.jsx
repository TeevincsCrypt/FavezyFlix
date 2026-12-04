import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';
import { cn } from '../../lib/utils';

/**
 * Soft drifting gold dust. Pauses automatically when offscreen or when the tab is hidden.
 * density = particles per 10,000 px² (capped).
 */
export default function ParticleField({
  className,
  density = 0.9,
  colors = ['#D6AD60', '#F3D99B', '#FFF4D6'],
  speed = 1,
  maxSize = 2.2,
}) {
  const ref = useRef(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let w = 0;
    let h = 0;
    let raf = 0;
    let visible = true;
    let particles = [];
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const make = (anywhere = true) => ({
      x: Math.random() * w,
      y: anywhere ? Math.random() * h : h + 10,
      r: 0.4 + Math.random() * maxSize,
      vx: (Math.random() - 0.5) * 0.15 * speed,
      vy: -(0.08 + Math.random() * 0.35) * speed,
      a: Math.random() * Math.PI * 2,
      tw: 0.008 + Math.random() * 0.02,
      c: colors[Math.floor(Math.random() * colors.length)],
    });

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(220, Math.floor(((w * h) / 10000) * density));
      particles = Array.from({ length: count }, () => make(true));
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.a += p.tw;
        if (p.y < -10 || p.x < -10 || p.x > w + 10) Object.assign(p, make(false));
        const alpha = 0.25 + Math.abs(Math.sin(p.a)) * 0.65;
        ctx.globalAlpha = alpha;
        ctx.fillStyle = p.c;
        ctx.shadowBlur = p.r * 6;
        ctx.shadowColor = p.c;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      ctx.shadowBlur = 0;
    };

    const loop = () => {
      draw();
      if (visible && !reduce) raf = requestAnimationFrame(loop);
    };

    resize();
    draw();
    if (!reduce) raf = requestAnimationFrame(loop);

    const ro = new ResizeObserver(() => {
      resize();
      draw();
    });
    ro.observe(canvas);

    const io = new IntersectionObserver(([entry]) => {
      const was = visible;
      visible = entry.isIntersecting && !document.hidden;
      if (visible && !was && !reduce) {
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(loop);
      }
    });
    io.observe(canvas);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [density, speed, maxSize, reduce]);

  return <canvas ref={ref} aria-hidden="true" className={cn('pointer-events-none absolute inset-0 h-full w-full', className)} />;
}
