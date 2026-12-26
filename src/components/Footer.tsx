import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, MessageCircle, Phone, Mail } from 'lucide-react';
import { WHATSAPP_NUMBER } from '../services/leadService.ts';
import { ALL_SERVICES } from '../data/siteData.ts';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#151A22] text-white/70 py-12 sm:py-16 border-t border-white/10 relative z-10 text-xs sm:text-sm">
      <div className="container mx-auto px-4 sm:px-5 max-w-[1180px]">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-7 sm:gap-10 pb-10 sm:pb-12 border-b border-white/10">
          {/* Brand Info */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" className="flex items-center gap-3 text-white font-bold text-2xl group">
              <img
                src="/assets/aistudio/logo-white-transparent.png"
                alt="Appeereo Marketing Logo"
                className="h-10 w-10 object-contain shrink-0 group-hover:scale-105 transition-transform drop-shadow-[0_2px_8px_rgba(255,255,255,0.25)]"
              />
              <span className="flex flex-col leading-none">
                <span className="tracking-tight text-xl font-bold font-['Space_Grotesk'] text-white">
                  appeereo
                </span>
                <small className="text-[9px] tracking-[3px] text-white/70 font-semibold font-['DM_Sans'] uppercase mt-0.5">
                  MARKETING
                </small>
              </span>
            </Link>

            <p className="text-white/65 text-xs sm:text-sm leading-relaxed max-w-sm">
              Appeereo is a creative digital marketing agency which helps aspirational brands to
              grow using expert SEO, innovative social media, brand development, web design,
              content and advertising services.
            </p>

            <div className="pt-2 flex flex-col gap-2 text-white/80">
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-emerald-400 hover:text-emerald-300 transition-colors"
              >
                <MessageCircle className="w-4 h-4 fill-emerald-400" />
                <span>WhatsApp: +91 81071 90955</span>
              </a>
              <a
                href="mailto:sakshamffdl@gmail.com"
                className="flex items-center gap-2 hover:text-white transition-colors"
              >
                <Mail className="w-4 h-4 text-[#82C1FF]" />
                <span>sakshamffdl@gmail.com</span>
              </a>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-3 space-y-3">
            <div className="text-xs font-bold uppercase tracking-widest text-[#82C1FF]">
              Pages
            </div>
            <ul className="space-y-2.5">
              <li>
                <Link to="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-white transition-colors">
                  All Services
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  About Appeereo
                </Link>
              </li>
              <li>
                <Link to="/work" className="hover:text-white transition-colors">
                  Case Studies & Work
                </Link>
              </li>
              <li>
                <Link to="/insights" className="hover:text-white transition-colors">
                  Growth Insights & Blog
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">
                  Contact & Free Audit
                </Link>
              </li>
              <li>
                <Link to="/privacy-policy" className="hover:text-white transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms-and-conditions" className="hover:text-white transition-colors">
                  Terms &amp; Conditions
                </Link>
              </li>
            </ul>
          </div>

          {/* Dedicated Services Links */}
          <div className="lg:col-span-3 space-y-3">
            <div className="text-xs font-bold uppercase tracking-widest text-[#82C1FF]">
              Service Disciplines
            </div>
            <ul className="space-y-2.5">
              {ALL_SERVICES.map((s) => (
                <li key={s.id}>
                  <Link
                    to={`/services/${s.slug}`}
                    className="hover:text-white transition-colors text-xs flex items-center justify-between group"
                  >
                    <span>{s.title}</span>
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Lead Pitch */}
          <div className="lg:col-span-2 space-y-3">
            <div className="text-xs font-bold uppercase tracking-widest text-[#82C1FF]">
              Growth Audit
            </div>
            <p className="text-xs text-white/60 leading-relaxed">
              Ready to make your brand unmissable? Request your free 30 minute strategy analysis.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-xs font-bold text-white bg-[#0870D5] hover:bg-[#005FBD] transition-all shadow-md"
            >
              <span>Book Audit</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/50">
          <p>© {currentYear} Appeereo Marketing. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-6">
            <Link to="/services" className="hover:text-white transition-colors">
              Services
            </Link>
            <Link to="/about" className="hover:text-white transition-colors">
              About
            </Link>
            <Link to="/work" className="hover:text-white transition-colors">
              Work
            </Link>
            <Link to="/insights" className="hover:text-white transition-colors">
              Insights
            </Link>
            <Link to="/contact" className="hover:text-white transition-colors">
              Contact
            </Link>
            <Link to="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms-and-conditions" className="hover:text-white transition-colors">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
