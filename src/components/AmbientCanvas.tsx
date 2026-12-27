import React, { useEffect, useRef } from 'react';

export const AmbientCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    let animationFrameId: number;
    let width = 0;
    let height = 0;
    const pointer = { x: -9999, y: -9999, active: false };

    interface Particle {
      x: number;
      y: number;
      radius: number;
      vx: number;
      vy: number;
      glow: boolean;
    }

    let particles: Particle[] = [];

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * ratio);
      canvas.height = Math.floor(height * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

      const count = Math.min(58, Math.max(24, Math.floor(window.innerWidth / 28)));
      particles = Array.from({ length: count }, (_, idx) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 2 + 1.2,
        vx: (Math.random() - 0.5) * 0.55,
        vy: (Math.random() - 0.5) * 0.55,
        glow: idx % 4 === 0,
      }));
    };

    const handlePointerMove = (e: PointerEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        // Soft halo on accent particles
        if (p.glow) {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius * 3.2, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(39, 140, 255, 0.10)';
          ctx.fill();
        }

        // Core particle dot
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(39, 140, 255, 0.42)';
        ctx.fill();

        // Connect nearby particles
        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 140) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(39, 140, 255, ${0.18 * (1 - dist / 140)})`;
            ctx.lineWidth = 0.85;
            ctx.stroke();
          }
        }

        // Interactive cursor constellation lines
        if (pointer.active) {
          const pdx = p.x - pointer.x;
          const pdy = p.y - pointer.y;
          const pdist = Math.sqrt(pdx * pdx + pdy * pdy);
          if (pdist < 160) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.strokeStyle = `rgba(130, 193, 255, ${0.28 * (1 - pdist / 160)})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      animationFrameId = requestAnimationFrame(draw);
    };

    resize();
    draw();
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerleave', handlePointerLeave);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerleave', handlePointerLeave);
    };
  }, []);

  return (
    <div
      className="fixed inset-0 z-20 pointer-events-none overflow-hidden"
      aria-hidden="true"
    >
      {/* Floating Ambient Gradient Orbs */}
      <div className="absolute -top-24 -left-24 w-[360px] sm:w-[520px] h-[360px] sm:h-[520px] rounded-full bg-[radial-gradient(circle,rgba(39,140,255,0.16),transparent_68%)] blur-2xl animate-bg-orb-1" />
      <div className="absolute -bottom-28 -right-24 w-[380px] sm:w-[560px] h-[380px] sm:h-[560px] rounded-full bg-[radial-gradient(circle,rgba(8,112,213,0.15),transparent_68%)] blur-2xl animate-bg-orb-2" />

      {/* Interactive Constellation Particle Network */}
      <canvas
        ref={canvasRef}
        className="w-full h-full opacity-85"
      />
    </div>
  );
};
