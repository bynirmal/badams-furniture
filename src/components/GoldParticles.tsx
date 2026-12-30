import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  phase: number;
  speed: number;
}

interface Trail {
  x: number;
  y: number;
  len: number;
  angle: number;
  speed: number;
  alpha: number;
}

export function GoldParticles({ className = '' }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const particleCount = Math.min(48, Math.max(24, Math.floor(width / 32)));
    const particles: Particle[] = Array.from({ length: particleCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.25,
      vy: -0.18 - Math.random() * 0.28,
      radius: 0.8 + Math.random() * 2.1,
      alpha: 0.18 + Math.random() * 0.55,
      phase: Math.random() * Math.PI * 2,
      speed: 0.008 + Math.random() * 0.018,
    }));

    const trails: Trail[] = Array.from({ length: 5 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      len: 110 + Math.random() * 140,
      angle: -0.35 + Math.random() * 0.25,
      speed: 0.55 + Math.random() * 0.75,
      alpha: 0.08 + Math.random() * 0.12,
    }));

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };

    window.addEventListener('resize', handleResize);

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // Subtle glowing gold light trails
      for (const t of trails) {
        const x2 = t.x + Math.cos(t.angle) * t.len;
        const y2 = t.y + Math.sin(t.angle) * t.len;
        const grad = ctx.createLinearGradient(t.x, t.y, x2, y2);
        grad.addColorStop(0, 'rgba(212, 175, 106, 0)');
        grad.addColorStop(0.5, `rgba(243, 220, 164, ${t.alpha})`);
        grad.addColorStop(1, 'rgba(212, 175, 106, 0)');

        ctx.beginPath();
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.4;
        ctx.moveTo(t.x, t.y);
        ctx.lineTo(x2, y2);
        ctx.stroke();

        if (!prefersReduced) {
          t.x += Math.cos(t.angle) * t.speed;
          t.y += Math.sin(t.angle) * t.speed;
          if (t.x > width + 220 || t.y < -180) {
            t.x = -160 - Math.random() * 200;
            t.y = height * (0.2 + Math.random() * 0.9);
          }
        }
      }

      // Floating warm amber dust motes
      for (const p of particles) {
        p.phase += p.speed;
        const twinkle = 0.55 + Math.sin(p.phase) * 0.45;
        const r = p.radius * (0.9 + Math.sin(p.phase) * 0.25);

        const glow = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, r * 4.2);
        glow.addColorStop(0, `rgba(243, 220, 164, ${p.alpha * twinkle})`);
        glow.addColorStop(0.35, `rgba(212, 175, 106, ${p.alpha * twinkle * 0.45})`);
        glow.addColorStop(1, 'rgba(212, 175, 106, 0)');

        ctx.beginPath();
        ctx.fillStyle = glow;
        ctx.arc(p.x, p.y, r * 4.2, 0, Math.PI * 2);
        ctx.fill();

        if (!prefersReduced) {
          p.x += p.vx + Math.sin(p.phase * 0.7) * 0.12;
          p.y += p.vy;
          if (p.y < -20) {
            p.y = height + 20;
            p.x = Math.random() * width;
          }
          if (p.x < -20) p.x = width + 20;
          if (p.x > width + 20) p.x = -20;
        }
      }

      rafId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    />
  );
}
