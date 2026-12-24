import React from 'react';
import { Phone, ArrowUpRight, Send } from 'lucide-react';

interface MobileBottomBarProps {
  onOpenEnquiry: () => void;
}

export const MobileBottomBar: React.FC<MobileBottomBarProps> = ({ onOpenEnquiry }) => {
  const scrollToContact = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const el = document.getElementById('contact');
    if (el) {
      const headerOffset = 84;
      const top = el.getBoundingClientRect().top + window.scrollY - headerOffset;
      window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
      window.history.replaceState(null, '', '#contact');
    }
  };

  return (
    <div
      className="sm:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#10151D]/95 backdrop-blur-xl border-t border-white/10 px-3 py-1.5 shadow-[0_-8px_30px_rgba(0,0,0,0.4)] flex items-center gap-2"
      style={{ paddingBottom: 'max(0.375rem, env(safe-area-inset-bottom))' }}
      aria-label="Mobile quick actions"
    >
      {/* 1-Tap Call */}
      <a
        href="tel:+918107190955"
        className="w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20 text-white flex items-center justify-center shrink-0 border border-white/10 active:scale-95 transition-transform"
        aria-label="Call Appeereo Marketing"
      >
        <Phone className="w-4 h-4 text-[#82C1FF]" />
      </a>

      {/* 1-Tap Scroll to Contact */}
      <a
        href="#contact"
        onClick={scrollToContact}
        className="flex-1 min-h-[40px] px-3 py-2 rounded-xl bg-white/10 border border-white/15 text-white font-bold text-xs flex items-center justify-center gap-1.5 active:scale-[0.98] transition-transform whitespace-nowrap"
        aria-label="Scroll to Contact Section"
      >
        <Send className="w-3.5 h-3.5 text-[#82C1FF] shrink-0" />
        <span className="truncate">Contact</span>
      </a>

      {/* 1-Tap Enquiry Modal */}
      <button
        type="button"
        onClick={onOpenEnquiry}
        className="flex-1 min-h-[40px] px-3 py-2 rounded-xl bg-[#0870D5] hover:bg-[#005FBD] text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-md shadow-[#0870D5]/30 active:scale-[0.98] transition-transform cursor-pointer whitespace-nowrap"
        aria-label="Open Enquiry Modal"
      >
        <span className="truncate">Let's Talk</span>
        <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
      </button>
    </div>
  );
};
