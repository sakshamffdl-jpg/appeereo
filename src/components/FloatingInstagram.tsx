import React, { useState } from 'react';
import { Instagram, ArrowUpRight, X, CheckCircle2, Sparkles } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig.ts';

export const FloatingInstagram: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [showLabel, setShowLabel] = useState(true);

  const instagram = SITE_CONFIG.socialLinks.find((s) => s.name === 'Instagram');
  const instagramUrl = instagram?.url || 'https://www.instagram.com/appeereo/?hl=en';
  const instagramHandle = instagram?.handle || '@appeereo';

  return (
    <div className="fixed bottom-20 left-3 sm:bottom-6 sm:left-6 z-40 flex flex-col items-start gap-2.5">
      {/* Expandable Instagram Profile Widget Card */}
      {isOpen && (
        <div
          className="w-[calc(100vw-24px)] max-w-[300px] sm:w-[310px] rounded-2xl bg-[#151D28]/95 backdrop-blur-xl border border-white/15 shadow-2xl overflow-hidden text-white animate-in fade-in slide-in-from-bottom-4 duration-200"
          role="dialog"
          aria-label="Appeereo Marketing Instagram Widget"
        >
          {/* Gradient Header */}
          <div className="bg-gradient-to-r from-[#F58529] via-[#DD2A7B] to-[#8134AF] px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Instagram className="w-4 h-4 text-white" />
              <span className="text-xs font-bold tracking-wide text-white">
                Instagram Official
              </span>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="w-6 h-6 rounded-full bg-black/20 hover:bg-black/35 flex items-center justify-center text-white transition-colors cursor-pointer"
              aria-label="Close Instagram widget"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Profile Info */}
          <div className="p-4 space-y-3">
            <div className="flex items-center gap-3">
              <div className="p-[2px] rounded-full bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] shrink-0">
                <div className="w-11 h-11 rounded-full bg-[#10151D] flex items-center justify-center p-2">
                  <img
                    src="/assets/aistudio/logo-white-transparent.png"
                    alt="Appeereo Marketing"
                    className="w-full h-full object-contain"
                  />
                </div>
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="text-sm font-bold font-['Space_Grotesk'] text-white truncate">
                    {instagramHandle}
                  </span>
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#278CFF] shrink-0" />
                </div>
                <div className="text-[11px] text-white/65 truncate">
                  Appeereo Marketing · Growth Agency
                </div>
              </div>
            </div>

            <p className="text-xs text-white/80 leading-relaxed">
              {SITE_CONFIG.tagline} Daily growth breakdowns, creative sprints &amp; brand launches.
            </p>

            {/* Quick Content Highlights */}
            <div className="grid grid-cols-3 gap-1.5 pt-1">
              <div className="rounded-lg bg-white/5 border border-white/10 px-2 py-1.5 text-center">
                <div className="text-[10px] font-bold text-white">Reels</div>
                <div className="text-[9px] text-white/55">Growth Tips</div>
              </div>
              <div className="rounded-lg bg-white/5 border border-white/10 px-2 py-1.5 text-center">
                <div className="text-[10px] font-bold text-white">Work</div>
                <div className="text-[9px] text-white/55">Case Studies</div>
              </div>
              <div className="rounded-lg bg-white/5 border border-white/10 px-2 py-1.5 text-center">
                <div className="text-[10px] font-bold text-white">DMs</div>
                <div className="text-[9px] text-white/55">Quick Reply</div>
              </div>
            </div>

            {/* Follow CTA */}
            <a
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-[#F58529] via-[#DD2A7B] to-[#8134AF] hover:opacity-95 text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-lg shadow-[#DD2A7B]/25 transition-all active:scale-[0.98]"
            >
              <Instagram className="w-3.5 h-3.5" />
              <span>Follow {instagramHandle}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      )}

      {/* Floating Left-Side Trigger Row */}
      <div className="flex items-center gap-2.5">
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          className="relative group w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] text-white flex items-center justify-center shadow-2xl shadow-[#DD2A7B]/35 hover:scale-110 transition-all duration-300 cursor-pointer"
          aria-label="Open Appeereo Marketing Instagram widget"
          aria-expanded={isOpen}
          title={`Follow ${instagramHandle} on Instagram`}
        >
          <span className="absolute inset-0 rounded-full bg-[#DD2A7B] animate-ping opacity-20 pointer-events-none" />
          <Instagram className="w-6 h-6 sm:w-7 sm:h-7 text-white group-hover:rotate-6 transition-transform" />
        </button>

        {/* Compact Label Pill */}
        {showLabel && !isOpen && (
          <div className="hidden md:flex items-center gap-2 py-2 px-3.5 bg-white text-[#10151D] text-xs font-semibold rounded-2xl shadow-xl border border-gray-100 animate-in fade-in slide-in-from-left-4 duration-300">
            <Sparkles className="w-3.5 h-3.5 text-[#DD2A7B] shrink-0" />
            <a
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#DD2A7B] transition-colors whitespace-nowrap"
            >
              Follow <span className="font-bold">{instagramHandle}</span>
            </a>
            <button
              type="button"
              onClick={() => setShowLabel(false)}
              className="text-gray-400 hover:text-gray-600 p-0.5 ml-0.5 cursor-pointer"
              aria-label="Dismiss Instagram label"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
