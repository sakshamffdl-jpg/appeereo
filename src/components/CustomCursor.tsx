import React, { useEffect, useRef, useState } from 'react';

export const CustomCursor: React.FC = () => {
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const labelRef = useRef<HTMLSpanElement | null>(null);

  const [hoverType, setHoverType] = useState<'default' | 'button' | 'card' | 'input'>('default');
  const [isMouseDown, setIsMouseDown] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const isTouch = window.matchMedia('(hover: none) and (pointer: coarse)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isTouch || reducedMotion) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;
    let prevX = mouseX;
    let prevY = mouseY;
    let velocityX = 0;
    let velocityY = 0;
    let animId: number;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!isVisible) setIsVisible(true);

      // Instant pinpoint dot positioning
      dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
    };

    // Physics render loop for trailing ring with dynamic fluid stretch
    const updateRing = () => {
      // Easing with momentum
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;

      velocityX = mouseX - prevX;
      velocityY = mouseY - prevY;
      prevX = mouseX;
      prevY = mouseY;

      const speed = Math.sqrt(velocityX * velocityX + velocityY * velocityY);
      const angle = Math.atan2(velocityY, velocityX) * (180 / Math.PI);
      const stretch = Math.min(1.4, 1 + speed * 0.008);
      const squeeze = Math.max(0.75, 1 - speed * 0.004);

      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%) rotate(${angle}deg) scale(${stretch}, ${squeeze})`;

      animId = requestAnimationFrame(updateRing);
    };

    const onMouseDown = () => setIsMouseDown(true);
    const onMouseUp = () => setIsMouseDown(false);

    const onMouseLeaveWindow = () => setIsVisible(false);
    const onMouseEnterWindow = () => setIsVisible(true);

    const onClick = (e: MouseEvent) => {
      // High-energy particle sparks
      const sparkCount = 6;
      for (let i = 0; i < sparkCount; i++) {
        const spark = document.createElement('span');
        spark.className = 'cursor-new-spark';
        const angle = (i / sparkCount) * Math.PI * 2 + (Math.random() - 0.5) * 0.4;
        const distance = 25 + Math.random() * 20;
        const tx = Math.cos(angle) * distance;
        const ty = Math.sin(angle) * distance;

        spark.style.left = `${e.clientX}px`;
        spark.style.top = `${e.clientY}px`;
        spark.style.setProperty('--tx', `${tx}px`);
        spark.style.setProperty('--ty', `${ty}px`);
        document.body.appendChild(spark);

        window.setTimeout(() => spark.remove(), 600);
      }

      // Expanding ripple ring
      const ripple = document.createElement('span');
      ripple.className = 'cursor-new-ripple';
      ripple.style.left = `${e.clientX}px`;
      ripple.style.top = `${e.clientY}px`;
      document.body.appendChild(ripple);
      window.setTimeout(() => ripple.remove(), 500);
    };

    // Attach dynamic hover detection
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      const interactiveBtn = target.closest('button, a, [role="button"], .button');
      const interactiveInput = target.closest('input, textarea, select');
      const interactiveCard = target.closest('article, .service-card, .portfolio-card');

      if (interactiveInput) {
        setHoverType('input');
      } else if (interactiveBtn) {
        setHoverType('button');
      } else if (interactiveCard) {
        setHoverType('card');
      } else {
        setHoverType('default');
      }
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);
    window.addEventListener('click', onClick);
    document.addEventListener('mouseover', handleMouseOver);
    document.addEventListener('mouseleave', onMouseLeaveWindow);
    document.addEventListener('mouseenter', onMouseEnterWindow);

    animId = requestAnimationFrame(updateRing);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      window.removeEventListener('click', onClick);
      document.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseleave', onMouseLeaveWindow);
      document.removeEventListener('mouseenter', onMouseEnterWindow);
      cancelAnimationFrame(animId);
    };
  }, [isVisible]);

  return (
    <>
      {/* 1. Precision Brand Core Pointer */}
      <div
        ref={dotRef}
        className={`fixed top-0 left-0 z-[9999] pointer-events-none transition-opacity duration-200 ${
          isVisible ? 'opacity-100' : 'opacity-0'
        }`}
        style={{ willChange: 'transform' }}
        aria-hidden="true"
      >
        <div
          className={`transition-all duration-200 ease-out flex items-center justify-center ${
            hoverType === 'input'
              ? 'w-1 h-5 bg-[#EF4444] rounded-full shadow-[0_0_10px_#DC2626]'
              : hoverType === 'button'
              ? 'w-3.5 h-3.5 bg-gradient-to-br from-[#EF4444] to-[#DC2626] rounded-full scale-125 shadow-[0_0_14px_4px_rgba(239, 68, 68,0.7)]'
              : hoverType === 'card'
              ? 'w-2.5 h-2.5 bg-white rounded-full shadow-[0_0_12px_#EF4444]'
              : 'w-2 h-2 bg-[#EF4444] rounded-full shadow-[0_0_10px_#DC2626]'
          } ${isMouseDown ? 'scale-75' : ''}`}
        >
          {/* Micro arrow indicator when hovering buttons */}
          {hoverType === 'button' && (
            <span className="text-[7px] text-white font-black leading-none pointer-events-none">
              ↗
            </span>
          )}
        </div>
      </div>

      {/* 2. Fluid Fluid Follower Aura Ring */}
      <div
        ref={ringRef}
        className={`fixed top-0 left-0 z-[9998] pointer-events-none transition-opacity duration-300 ${
          isVisible ? 'opacity-100' : 'opacity-0'
        }`}
        style={{ willChange: 'transform' }}
        aria-hidden="true"
      >
        <div
          className={`rounded-full transition-all duration-300 ease-out border backdrop-blur-[0.5px] ${
            hoverType === 'button'
              ? 'w-14 h-14 border-[#EF4444] bg-[#DC2626]/15 shadow-[0_0_24px_rgba(220, 38, 38,0.35)] scale-110'
              : hoverType === 'card'
              ? 'w-16 h-16 border-white/60 bg-white/10 shadow-[0_0_20px_rgba(255,255,255,0.2)]'
              : hoverType === 'input'
              ? 'w-9 h-9 border-[#EF4444]/40 bg-transparent'
              : 'w-9 h-9 border-[#DC2626]/60 bg-[#DC2626]/5 shadow-[0_0_12px_rgba(220, 38, 38,0.2)]'
          } ${isMouseDown ? 'scale-90 opacity-80' : ''}`}
        >
          {/* Subtle micro crosshair ticks */}
          <span className="absolute -top-1 left-1/2 -translate-x-1/2 w-0.5 h-1 bg-[#EF4444]/50 rounded-full" />
          <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-0.5 h-1 bg-[#EF4444]/50 rounded-full" />
          <span className="absolute top-1/2 -left-1 -translate-y-1/2 w-1 h-0.5 bg-[#EF4444]/50 rounded-full" />
          <span className="absolute top-1/2 -right-1 -translate-y-1/2 w-1 h-0.5 bg-[#EF4444]/50 rounded-full" />
        </div>
      </div>
    </>
  );
};
