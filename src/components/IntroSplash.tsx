import React, { useState, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

export const IntroSplash: React.FC = () => {
  const { pathname } = useLocation();
  const [show, setShow] = useState(true);
  const [fading, setFading] = useState(false);
  const [cycleId, setCycleId] = useState(0);
  const isFirstMount = useRef(true);

  useEffect(() => {
    // Respect reduced motion preference
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      setShow(false);
      return;
    }

    if (isFirstMount.current) {
      isFirstMount.current = false;
    } else {
      setCycleId((prev) => prev + 1);
    }

    setShow(true);
    setFading(false);

    // 0.5 second (500ms) active website starting icon duration
    const fadeTimer = window.setTimeout(() => {
      setFading(true);
    }, 500);

    // Complete removal cleanly after quick fade-out
    const removeTimer = window.setTimeout(() => {
      setShow(false);
    }, 750);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(removeTimer);
    };
  }, [pathname]);

  if (!show) return null;

  return (
    <div
      key={cycleId}
      className={`fixed inset-0 z-[100000] flex flex-col items-center justify-center bg-[#10151D] transition-all duration-250 ease-out pointer-events-none select-none ${
        fading ? 'opacity-0 scale-105' : 'opacity-100 scale-100'
      }`}
      aria-hidden="true"
    >
      {/* Background radial glow */}
      <div className="absolute w-[320px] sm:w-[400px] h-[320px] sm:h-[400px] rounded-full bg-[#DC2626]/25 blur-3xl pointer-events-none animate-pulse" />

      {/* Center Logo & Brand Block */}
      <div className="relative z-10 flex flex-col items-center text-center space-y-4">
        {/* Pulsing ring behind logo */}
        <div className="relative flex items-center justify-center">
          <div className="absolute w-28 h-28 rounded-full border border-[#EF4444]/40 animate-ping opacity-30" />
          <div className="w-20 h-20 rounded-2xl flex items-center justify-center p-2 shadow-2xl relative z-10">
            <img
              src="/assets/aistudio/logo-white-transparent.png"
              alt="Appeereo"
              className="w-16 h-16 object-contain drop-shadow-[0_0_20px_rgba(239, 68, 68,0.7)] animate-in zoom-in-75 duration-300"
            />
          </div>
        </div>

        {/* Brand Text */}
        <div className="space-y-1">
          <div className="text-2xl sm:text-3xl font-extrabold font-['Space_Grotesk'] text-white tracking-tight">
            appeereo
          </div>
          <p className="text-[10px] tracking-[4px] text-[#FCA5A5] font-bold font-['DM_Sans'] uppercase">
            MARKETING
          </p>
        </div>

        {/* 0.5s Fast Progress Line */}
        <div className="w-36 h-1 bg-white/10 rounded-full overflow-hidden mt-3 relative">
          <div
            className="h-full bg-gradient-to-r from-[#DC2626] to-[#EF4444] rounded-full"
            style={{
              animation: 'introBar 0.5s ease-out forwards',
            }}
          />
        </div>
      </div>
    </div>
  );
};
