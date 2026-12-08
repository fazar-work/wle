'use client';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  rotation: number;
  vRot: number;
  alpha: number;
}

const COLORS = ['#2563EB', '#06B6D4', '#10B981', '#F59E0B', '#EC4899', '#8B5CF6'];

/** Lightweight full-screen canvas confetti burst (auto-cleans up) */
export function launchConfetti() {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;

  const canvas = document.createElement('canvas');
  canvas.style.position = 'fixed';
  canvas.style.inset = '0';
  canvas.style.width = '100vw';
  canvas.style.height = '100vh';
  canvas.style.pointerEvents = 'none';
  canvas.style.zIndex = '9999';

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = window.innerWidth;
  const h = window.innerHeight;
  canvas.width = w * dpr;
  canvas.height = h * dpr;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  ctx.scale(dpr, dpr);

  document.body.appendChild(canvas);

  const particles: Particle[] = [];
  const count = 85;
  for (let i = 0; i < count; i++) {
    const fromLeft = i % 2 === 0;
    const angle = fromLeft
      ? -Math.PI / 4 + (Math.random() - 0.5) * 0.7
      : (-3 * Math.PI) / 4 + (Math.random() - 0.5) * 0.7;
    const speed = 7 + Math.random() * 9;
    particles.push({
      x: fromLeft ? w * 0.18 : w * 0.82,
      y: h * 0.65,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 3,
      size: 6 + Math.random() * 5,
      color: COLORS[i % COLORS.length],
      rotation: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.25,
      alpha: 1,
    });
  }

  let frame = 0;
  const maxFrames = 110;

  function tick() {
    if (!ctx) return;
    frame += 1;
    ctx.clearRect(0, 0, w, h);

    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.28; // gravity
      p.vx *= 0.99;
      p.rotation += p.vRot;
      if (frame > 75) {
        p.alpha = Math.max(0, p.alpha - 0.03);
      }

      ctx.save();
      ctx.globalAlpha = p.alpha;
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.65);
      ctx.restore();
    }

    if (frame < maxFrames) {
      requestAnimationFrame(tick);
    } else {
      canvas.remove();
    }
  }

  requestAnimationFrame(tick);
}
