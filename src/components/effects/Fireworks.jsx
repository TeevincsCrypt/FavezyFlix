import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';
import { cn } from '../../lib/utils';

const PALETTE = ['#D6AD60', '#F3D99B', '#FFF4D6', '#E50914', '#ff5a62', '#ffffff'];

/**
 * Canvas fireworks with transparent trails.
 * - `active`: launches shells automatically at a gentle cadence.
 * - ref.burst(count): fires a volley on demand.
 */
const Fireworks = forwardRef(function Fireworks({ active = false, className, intensity = 1 }, ref) {
  const canvasRef = useRef(null);
  const api = useRef({ burst: () => {} });
  const reduce = useReducedMotion();

  useImperativeHandle(ref, () => ({ burst: (n) => api.current.burst(n) }), []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || reduce) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0;
    let h = 0;
    let raf = 0;
    let running = false;
    let lastLaunch = 0;
    const rockets = [];
    const sparks = [];

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      w = r.width;
      h = r.height;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const launch = () => {
      const tx = w * (0.15 + Math.random() * 0.7);
      const ty = h * (0.12 + Math.random() * 0.35);
      rockets.push({
        x: tx + (Math.random() - 0.5) * 80,
        y: h + 10,
        tx,
        ty,
        color: PALETTE[Math.floor(Math.random() * PALETTE.length)],
        speed: 7 + Math.random() * 4,
      });
    };

    const explode = (x, y, color) => {
      const count = Math.floor((60 + Math.random() * 50) * intensity);
      const ring = Math.random() < 0.35;
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + Math.random() * 0.1;
        const v = ring ? 3.4 + Math.random() * 0.3 : 0.6 + Math.random() * 4;
        sparks.push({
          x,
          y,
          vx: Math.cos(angle) * v,
          vy: Math.sin(angle) * v,
          life: 1,
          decay: 0.008 + Math.random() * 0.012,
          color: Math.random() < 0.2 ? '#FFF4D6' : color,
          size: 1 + Math.random() * 1.6,
        });
      }
    };

    const frame = (t) => {
      // fade previous frame while preserving transparency
      ctx.globalCompositeOperation = 'destination-out';
      ctx.fillStyle = 'rgba(0,0,0,0.22)';
      ctx.fillRect(0, 0, w, h);
      ctx.globalCompositeOperation = 'lighter';

      if (active && t - lastLaunch > 900 + Math.random() * 900) {
        launch();
        lastLaunch = t;
      }

      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        const dx = r.tx - r.x;
        const dy = r.ty - r.y;
        const dist = Math.hypot(dx, dy);
        if (dist < r.speed * 1.5) {
          explode(r.tx, r.ty, r.color);
          rockets.splice(i, 1);
          continue;
        }
        r.x += (dx / dist) * r.speed;
        r.y += (dy / dist) * r.speed;
        ctx.fillStyle = r.color;
        ctx.beginPath();
        ctx.arc(r.x, r.y, 1.8, 0, Math.PI * 2);
        ctx.fill();
      }

      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.vx *= 0.985;
        s.vy = s.vy * 0.985 + 0.045;
        s.x += s.vx;
        s.y += s.vy;
        s.life -= s.decay;
        if (s.life <= 0) {
          sparks.splice(i, 1);
          continue;
        }
        ctx.globalAlpha = Math.max(0, s.life);
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size * s.life + 0.3, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      if (active || rockets.length || sparks.length) {
        raf = requestAnimationFrame(frame);
      } else {
        running = false;
        ctx.clearRect(0, 0, w, h);
      }
    };

    const ensureRunning = () => {
      if (running) return;
      running = true;
      raf = requestAnimationFrame(frame);
    };

    api.current.burst = (n = 5) => {
      for (let i = 0; i < n; i++) setTimeout(launch, i * 220);
      ensureRunning();
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    if (active) ensureRunning();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      api.current.burst = () => {};
    };
  }, [active, intensity, reduce]);

  return <canvas ref={canvasRef} aria-hidden="true" className={cn('pointer-events-none absolute inset-0 h-full w-full', className)} />;
});

export default Fireworks;
