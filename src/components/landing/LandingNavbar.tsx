import React, { useState, useEffect } from 'react';
import { ArrowRight } from 'lucide-react';

interface NavbarProps {
  onOpenEnquiry: () => void;
}

export const LandingNavbar: React.FC<NavbarProps> = ({ onOpenEnquiry }) => {
  const [isSticky, setIsSticky] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsSticky(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    window.history.replaceState(null, '', '#home');
  };

  return (
    <header
      className={`w-full transition-all duration-300 z-50 ${
        isSticky
          ? 'fixed top-0 left-0 right-0 bg-[#10151D]/92 backdrop-blur-md shadow-xl border-b border-white/10 py-3'
          : 'absolute top-0 left-0 py-4 sm:py-5'
      }`}
    >
      <nav
        className="container mx-auto px-4 sm:px-6 max-w-[1180px] flex items-center justify-between gap-2 sm:gap-4"
        aria-label="Main navigation"
      >
        {/* Left: Appeereo Logo, Brand Name & Glowing Accent Dot */}
        <a
          href="#home"
          onClick={scrollToTop}
          className="flex items-center gap-2 sm:gap-2.5 text-white font-bold tracking-tight group shrink-0"
        >
          <img
            src="/assets/aistudio/logo-white-transparent.png"
            alt="Appeereo Marketing Logo"
            className="h-7 w-7 sm:h-8 sm:w-8 object-contain group-hover:scale-105 transition-transform shrink-0 drop-shadow-[0_2px_10px_rgba(239, 68, 68,0.45)]"
          />
          <span className="flex items-center gap-1.5 sm:gap-2">
            <span className="tracking-tight text-sm sm:text-lg font-bold font-['Space_Grotesk'] text-white whitespace-nowrap">
              Appeereo <span className="hidden sm:inline">Marketing</span>
            </span>
            <span
              className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-[#EF4444] shadow-[0_0_8px_#EF4444] inline-block shrink-0"
              aria-hidden="true"
            />
          </span>
        </a>

        {/* Center: Sleek "Main Website" Pill Button */}
        <div className="flex items-center justify-center min-w-0">
          <a
            href="https://appeereo.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-2.5 sm:px-5 py-1.5 sm:py-2 rounded-full text-[11px] sm:text-xs font-medium text-white/90 hover:text-white bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 hover:border-white/30 backdrop-blur-sm transition-all whitespace-nowrap"
          >
            Main Website
          </a>
        </div>

        {/* Right: Prominent Pill CTA Button */}
        <div className="flex items-center justify-end shrink-0">
          <button
            type="button"
            onClick={onOpenEnquiry}
            className="inline-flex items-center justify-center gap-1 sm:gap-1.5 px-3 sm:px-6 py-1.5 sm:py-2.5 rounded-full text-[11px] sm:text-xs font-bold text-white bg-gradient-to-r from-[#DC2626] to-[#EF4444] hover:brightness-110 hover:-translate-y-0.5 active:scale-[0.98] transition-all shadow-[0_0_24px_rgba(239, 68, 68,0.4)] whitespace-nowrap cursor-pointer"
          >
            <span>Let's Talk</span>
            <ArrowRight className="w-3.5 h-3.5 shrink-0" />
          </button>
        </div>
      </nav>
    </header>
  );
};
