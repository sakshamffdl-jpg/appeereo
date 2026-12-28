import React, { useEffect, useRef } from 'react';

export const AmbientCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    const isMobile = window.innerWidth < 768;
    const isTouch = window.matchMedia('(hover: none) and (pointer: coarse)').matches;

    let animationFrameId = 0;
    let width = 0;
    let height = 0;
    let lastFrameTime = 0;
    // Cap mobile canvas to ~30fps for buttery-smooth touch scrolling; 60fps on desktop
    const frameInterval = isMobile ? 33 : 16;
    const maxDist = isMobile ? 110 : 140;
    const maxDistSq = maxDist * maxDist;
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
      const mobileNow = window.innerWidth < 768;
      const ratio = mobileNow ? 1 : Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * ratio);
      canvas.height = Math.floor(height * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

      const count = mobileNow
        ? 16
        : Math.min(52, Math.max(24, Math.floor(window.innerWidth / 30)));
      particles = Array.from({ length: count }, (_, idx) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 1.8 + 1.1,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        glow: !mobileNow && idx % 4 === 0,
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

    const draw = (now: number) => {
      animationFrameId = requestAnimationFrame(draw);
      if (document.hidden || now - lastFrameTime < frameInterval) {
        return;
      }
      lastFrameTime = now;

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        if (p.glow) {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius * 3, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(39, 140, 255, 0.10)';
          ctx.fill();
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(39, 140, 255, 0.42)';
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const distSq = dx * dx + dy * dy;

          if (distSq < maxDistSq) {
            const alpha = 0.18 * (1 - distSq / maxDistSq);
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(39, 140, 255, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 0.85;
            ctx.stroke();
          }
        }

        if (pointer.active && !isTouch) {
          const pdx = p.x - pointer.x;
          const pdy = p.y - pointer.y;
          const pdistSq = pdx * pdx + pdy * pdy;
          if (pdistSq < 25600) {
            const alpha = 0.28 * (1 - pdistSq / 25600);
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.strokeStyle = `rgba(130, 193, 255, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }
    };

    resize();
    animationFrameId = requestAnimationFrame(draw);
    window.addEventListener('resize', resize, { passive: true });
    if (!isTouch) {
      window.addEventListener('pointermove', handlePointerMove, { passive: true });
      window.addEventListener('pointerleave', handlePointerLeave);
    }

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resize);
      if (!isTouch) {
        window.removeEventListener('pointermove', handlePointerMove);
        window.removeEventListener('pointerleave', handlePointerLeave);
      }
    };
  }, []);

  return (
    <div
      className="fixed inset-0 z-20 pointer-events-none overflow-hidden"
      aria-hidden="true"
    >
      {/* Floating Ambient Gradient Orbs (smooth GPU transform without expensive filter blur) */}
      <div className="hidden sm:block absolute -top-24 -left-24 w-[520px] h-[520px] rounded-full bg-[radial-gradient(circle,rgba(39,140,255,0.16),transparent_68%)] animate-bg-orb-1" />
      <div className="hidden sm:block absolute -bottom-28 -right-24 w-[560px] h-[560px] rounded-full bg-[radial-gradient(circle,rgba(8,112,213,0.15),transparent_68%)] animate-bg-orb-2" />

      {/* Interactive Constellation Particle Network */}
      <canvas
        ref={canvasRef}
        className="w-full h-full opacity-80"
      />
    </div>
  );
};
