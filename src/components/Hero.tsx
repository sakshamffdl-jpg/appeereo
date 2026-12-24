import React from 'react';
import { ArrowUpRight, ArrowDown } from 'lucide-react';
import { HeroGraphic } from './HeroGraphic.tsx';

interface HeroProps {
  onOpenEnquiry: () => void;
  onSelectCategory?: (category: 'all' | 'search' | 'creative' | 'web') => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenEnquiry, onSelectCategory }) => {
  const scrollToServices = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    if (onSelectCategory) {
      onSelectCategory('all');
    }
    const el = document.getElementById('services');
    if (el) {
      const headerOffset = 84;
      const top = el.getBoundingClientRect().top + window.scrollY - headerOffset;
      window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
      window.history.replaceState(null, '', '#services');
    }
  };

  return (
    <>
      <section
        id="home"
        className="relative min-h-[auto] lg:min-h-[740px] pt-20 sm:pt-28 md:pt-32 lg:pt-36 pb-10 sm:pb-16 lg:pb-20 text-white overflow-hidden flex items-center bg-[radial-gradient(circle_at_80%_40%,rgba(8,112,213,0.5),transparent_35%),linear-gradient(120deg,#171C25,#262C36_55%,#172B43)]"
      >
        {/* Background Decorative Rings */}
        <div
          className="absolute -right-56 top-24 w-[600px] h-[600px] rounded-full border border-white/10 pointer-events-none shadow-[0_0_0_60px_rgba(255,255,255,0.025),0_0_0_120px_rgba(255,255,255,0.02)] hidden sm:block"
          aria-hidden="true"
        />

        <div className="container mx-auto px-4 sm:px-6 max-w-[1180px] relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 md:gap-12 lg:gap-8 items-center">
            {/* Left Content */}
            <div className="lg:col-span-6 xl:col-span-7 space-y-4 sm:space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 sm:gap-2.5 text-[#82C1FF] text-[11px] sm:text-xs font-bold tracking-[2px] uppercase">
                <span className="w-5 sm:w-6 h-[2px] bg-current inline-block" />
                Creative minds. Measurable growth.
              </div>

              <h1 className="text-[32px] sm:text-5xl lg:text-[54px] xl:text-7xl font-bold font-['Space_Grotesk'] leading-[1.08] sm:leading-[1.02] tracking-tight text-white text-balance">
                Make your brand <br className="hidden sm:inline" />
                <span className="text-[#6AB4FF]">impossible</span> <br className="hidden sm:inline" />
                to ignore.
              </h1>

              <p className="text-white/80 text-sm sm:text-lg max-w-xl mx-auto lg:mx-0 leading-relaxed font-normal">
                We turn big ideas into bold digital experiences. From smarter SEO to scroll-stopping
                social content, Appeereo helps your brand get seen, remembered, and chosen.
              </p>

              <div className="flex flex-row items-center gap-2 sm:gap-3 pt-2 justify-center lg:justify-start">
                <button
                  type="button"
                  onClick={onOpenEnquiry}
                  className="inline-flex items-center justify-center gap-1 sm:gap-1.5 min-h-[40px] px-2.5 sm:px-5 py-2.5 sm:py-3 rounded-xl font-bold text-white bg-[#0870D5] hover:bg-[#005FBD] active:scale-[0.99] transition-all shadow-md shadow-[#0870D5]/25 cursor-pointer text-[11px] sm:text-sm whitespace-nowrap shrink-0"
                >
                  <span>Grow with Appeereo</span>
                  <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                </button>

                <a
                  href="#services"
                  onClick={scrollToServices}
                  className="inline-flex items-center justify-center gap-1 sm:gap-1.5 min-h-[40px] px-2.5 sm:px-5 py-2.5 sm:py-3 rounded-xl font-bold text-white border border-white/35 hover:bg-white hover:text-[#0870D5] active:scale-[0.99] transition-all text-[11px] sm:text-sm whitespace-nowrap shrink-0"
                >
                  <span>Explore our services</span>
                  <ArrowDown className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                </a>
              </div>

              <p className="text-white/60 text-xs sm:text-sm pt-1 sm:pt-3">
                Strategy-led. Creativity-powered. Built around your goals.
              </p>
            </div>

            {/* Right Interactive & Responsive Brand Visual */}
            <div className="lg:col-span-6 xl:col-span-5 relative flex items-center justify-center w-full py-2 sm:py-4">
              <HeroGraphic onSelectCategory={onSelectCategory} />
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities Strip */}
      <section className="bg-white border-b border-[rgba(16,21,29,0.12)] py-5 sm:py-7 relative z-10">
        <div className="container mx-auto px-4 sm:px-6 max-w-[1180px] flex flex-col md:flex-row items-center justify-between gap-4 sm:gap-6 text-center md:text-left">
          <p className="text-[#687383] text-xs sm:text-sm font-medium max-w-[260px] md:max-w-[210px] leading-relaxed shrink-0">
            The right mix for brands ready to move forward.
          </p>

          <div className="flex flex-wrap items-center justify-center md:justify-end lg:justify-between gap-x-5 gap-y-2 sm:gap-5 lg:gap-8 text-[#8B94A1] font-bold font-['Space_Grotesk'] text-xs sm:text-sm tracking-wider uppercase flex-1">
            <span className="hover:text-[#0870D5] transition-colors cursor-default whitespace-nowrap">STRATEGY</span>
            <span className="hidden sm:inline text-[#0870D5]/30" aria-hidden="true">•</span>
            <span className="hover:text-[#0870D5] transition-colors cursor-default whitespace-nowrap">SEO</span>
            <span className="hidden sm:inline text-[#0870D5]/30" aria-hidden="true">•</span>
            <span className="hover:text-[#0870D5] transition-colors cursor-default whitespace-nowrap">SOCIAL</span>
            <span className="hidden sm:inline text-[#0870D5]/30" aria-hidden="true">•</span>
            <span className="hover:text-[#0870D5] transition-colors cursor-default whitespace-nowrap">CREATIVE</span>
            <span className="hidden sm:inline text-[#0870D5]/30" aria-hidden="true">•</span>
            <span className="hover:text-[#0870D5] transition-colors cursor-default whitespace-nowrap">GROWTH</span>
          </div>
        </div>
      </section>
    </>
  );
};
