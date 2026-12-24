import React from 'react';
import {
  ArrowUpRight,
  MessageCircle,
  Mail,
  Instagram,
  Linkedin,
  Facebook,
  Youtube,
  Share2,
  Globe,
} from 'lucide-react';
import { WHATSAPP_NUMBER } from '../services/leadService.ts';
import { SITE_CONFIG } from '../config/siteConfig.ts';
import { LANDING_SERVICES } from '../data/siteData.ts';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const quickNav = [
    { label: 'Home', id: 'home' },
    { label: 'About Us', id: 'about' },
    { label: 'Our Services', id: 'services' },
    { label: 'Reviews', id: 'reviews' },
    { label: 'Instagram Feed', id: 'instagram' },
    { label: 'FAQ', id: 'faq' },
    { label: 'Contact Us', id: 'contact' },
  ];

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    if (id === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      window.history.replaceState(null, '', '#home');
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      const headerOffset = 84;
      const top = el.getBoundingClientRect().top + window.scrollY - headerOffset;
      window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
      window.history.replaceState(null, '', `#${id}`);
    }
  };

  const renderSocialIcon = (name: string) => {
    switch (name) {
      case 'Instagram':
        return <Instagram className="w-4 h-4" />;
      case 'LinkedIn':
        return <Linkedin className="w-4 h-4" />;
      case 'Facebook':
        return <Facebook className="w-4 h-4" />;
      case 'YouTube':
        return <Youtube className="w-4 h-4" />;
      default:
        return <Share2 className="w-4 h-4" />;
    }
  };

  return (
    <footer className="bg-[#151A22] text-white/70 py-12 sm:py-16 border-t border-white/10 relative z-10 text-xs sm:text-sm">
      <div className="container mx-auto px-4 sm:px-6 max-w-[1180px]">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 sm:gap-10 pb-10 sm:pb-12 border-b border-white/10">
          {/* Brand Info & Social Icons */}
          <div className="lg:col-span-4 space-y-4">
            <a
              href="#home"
              onClick={(e) => scrollToSection(e, 'home')}
              className="flex items-center gap-3 text-white font-bold text-2xl group w-fit"
            >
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
            </a>

            <p className="text-white/65 text-xs sm:text-sm leading-relaxed max-w-sm">
              Where creative minds meet digital innovation. Appeereo empowers businesses with
              strategic digital marketing, content creation, branding, and performance-driven ads.
            </p>

            <div className="pt-1 flex flex-col gap-2 text-white/80">
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-emerald-400 hover:text-emerald-300 transition-colors w-fit"
              >
                <MessageCircle className="w-4 h-4 fill-emerald-400" />
                <span>WhatsApp: {SITE_CONFIG.whatsapp.display}</span>
              </a>
              <a
                href={`mailto:${SITE_CONFIG.email.address}`}
                className="flex items-center gap-2 hover:text-white transition-colors w-fit"
              >
                <Mail className="w-4 h-4 text-[#82C1FF]" />
                <span>{SITE_CONFIG.email.display}</span>
              </a>
            </div>

            {/* Social Media Icon Row */}
            <div className="pt-2 flex flex-wrap items-center gap-2">
              {SITE_CONFIG.socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${social.name} (${social.handle})`}
                  title={`${social.name} — ${social.handle}`}
                  className="w-9 h-9 rounded-xl bg-white/5 hover:bg-[#0870D5] border border-white/10 text-white/80 hover:text-white flex items-center justify-center transition-all hover:-translate-y-0.5"
                >
                  {renderSocialIcon(social.name)}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div className="lg:col-span-3 space-y-3">
            <div className="text-xs font-bold uppercase tracking-widest text-[#82C1FF]">
              Quick Links
            </div>
            <ul className="space-y-2.5">
              {quickNav.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => scrollToSection(e, item.id)}
                    className="hover:text-white transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Service Links */}
          <div className="lg:col-span-3 space-y-3">
            <div className="text-xs font-bold uppercase tracking-widest text-[#82C1FF]">
              Our Services
            </div>
            <ul className="space-y-2.5">
              {LANDING_SERVICES.map((s) => (
                <li key={s.id}>
                  <a
                    href="#services"
                    onClick={(e) => scrollToSection(e, 'services')}
                    className="hover:text-white transition-colors text-xs flex items-center justify-between group"
                  >
                    <span>{s.title}</span>
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Main Website & CTA */}
          <div className="lg:col-span-2 space-y-3">
            <div className="text-xs font-bold uppercase tracking-widest text-[#82C1FF]">
              Main Website
            </div>
            <p className="text-xs text-white/60 leading-relaxed">
              Visit our official main website to explore the full Appeereo Marketing experience.
            </p>
            <div className="flex flex-col gap-2.5 pt-1">
              <a
                href="https://appeereo.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full text-xs font-bold text-white bg-[#0870D5] hover:bg-[#005FBD] transition-all shadow-md whitespace-nowrap"
              >
                <Globe className="w-3.5 h-3.5" />
                <span>appeereo.com</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a
                href="#contact"
                onClick={(e) => scrollToSection(e, 'contact')}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold text-white/85 hover:text-white bg-white/5 hover:bg-white/10 border border-white/15 transition-all whitespace-nowrap"
              >
                <span>Let's Work Together</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/50">
          <p>© {currentYear} Appeereo Marketing. All rights reserved.</p>
          <a
            href="https://appeereo.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[#82C1FF] hover:text-white transition-colors font-semibold"
          >
            <span>https://appeereo.com</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
};
