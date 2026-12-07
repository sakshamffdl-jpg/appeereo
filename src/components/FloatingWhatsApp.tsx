import React, { useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { WHATSAPP_NUMBER } from '../services/leadService.ts';

export const FloatingWhatsApp: React.FC = () => {
  const [showTooltip, setShowTooltip] = useState(true);

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    'Hello Appeereo Marketing! I found your website and would like to learn more about your services.'
  )}`;

  return (
    <div className="hidden sm:flex fixed bottom-6 right-6 z-40 items-center gap-3">
      {/* Tooltip / Prompt bubble */}
      {showTooltip && (
        <div className="hidden md:flex items-center gap-2 py-2 px-3.5 bg-white text-[#10151D] text-xs font-semibold rounded-2xl shadow-xl border border-gray-100 animate-in fade-in slide-in-from-right-4 duration-300">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping inline-block" />
          <span>Need quick marketing advice? Chat with us!</span>
          <button
            type="button"
            onClick={() => setShowTooltip(false)}
            className="text-gray-400 hover:text-gray-600 p-0.5 ml-1"
            aria-label="Dismiss tooltip"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Floating Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="relative group w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-white flex items-center justify-center shadow-2xl hover:scale-110 transition-all duration-300 shadow-[#25D366]/40 cursor-pointer"
        aria-label="Chat directly with Appeereo Marketing on WhatsApp"
        title="Chat on WhatsApp (+91 81071 90955)"
      >
        <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-25 pointer-events-none" />
        <MessageCircle className="w-7 h-7 fill-white text-white group-hover:rotate-6 transition-transform" />
      </a>
    </div>
  );
};
