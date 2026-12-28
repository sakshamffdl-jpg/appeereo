import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Menu,
  X,
  ArrowUpRight,
  ChevronDown,
  Search,
  Share2,
  Palette,
  Target,
  Code2,
  Zap,
  Phone,
  Sparkles,
} from 'lucide-react';
import { ALL_SERVICES } from '../data/siteData.ts';

interface NavbarProps {
  onOpenEnquiry: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenEnquiry }) => {
  const [isSticky, setIsSticky] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesDropdown, setServicesDropdown] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsSticky(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile drawer on route change
  useEffect(() => {
    setMobileOpen(false);
    setServicesDropdown(false);
    setMobileServicesOpen(false);
  }, [location.pathname]);

  // Lock background scroll when mobile drawer is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services', hasDropdown: true },
    { name: 'About Us', path: '/about' },
    { name: 'Our Work', path: '/work' },
    { name: 'Insights', path: '/insights' },
    { name: 'Contact', path: '/contact' },
  ];

  const renderServiceIcon = (name: string, className = 'w-4 h-4 text-[#DC2626]') => {
    switch (name) {
      case 'Search':
        return <Search className={className} />;
      case 'Share2':
        return <Share2 className={className} />;
      case 'Palette':
        return <Palette className={className} />;
      case 'Target':
        return <Target className={className} />;
      case 'Code2':
        return <Code2 className={className} />;
      default:
        return <Zap className={className} />;
    }
  };

  const isHome = location.pathname === '/';

  return (
    <>
      <header
        className={`w-full transition-all duration-300 z-50 ${
          isSticky
            ? 'fixed top-0 left-0 right-0 bg-[#10151D]/95 backdrop-blur-md shadow-xl border-b border-white/10 py-2 sm:py-3'
            : isHome
            ? 'absolute top-0 left-0 py-2.5 sm:py-5'
            : 'fixed top-0 left-0 right-0 bg-[#10151D] shadow-md border-b border-white/10 py-2 sm:py-3.5'
        }`}
      >
        <nav
          className="container mx-auto px-4 sm:px-5 max-w-[1180px] flex items-center justify-between"
          aria-label="Main navigation"
        >
          {/* Brand Logo & Name */}
          <Link
            to="/"
            className="flex items-center gap-2.5 sm:gap-3 text-white font-bold tracking-tight text-xl sm:text-2xl group shrink-0"
          >
            <img
              src="/assets/aistudio/logo-white-transparent.png"
              alt="Appeereo Marketing Logo"
              className="h-8 w-8 sm:h-9 sm:w-9 object-contain group-hover:scale-105 transition-transform shrink-0 drop-shadow-[0_2px_10px_rgba(239, 68, 68,0.4)]"
            />
            <span className="flex flex-col leading-none">
              <span className="tracking-tight text-lg sm:text-xl font-bold font-['Space_Grotesk'] text-white">
                appeereo
              </span>
              <small className="text-[8px] sm:text-[9px] tracking-[2.5px] sm:tracking-[3px] text-white/70 font-semibold font-['DM_Sans'] uppercase mt-0.5">
                MARKETING
              </small>
            </span>
          </Link>

          {/* Desktop & Tablet (768px+) Navigation Links */}
          <div className="hidden md:flex items-center gap-4 lg:gap-7 text-[13px] lg:text-sm font-medium text-white/80">
            {navLinks.map((link) => {
              const isActive =
                link.path === '/'
                  ? location.pathname === '/'
                  : location.pathname.startsWith(link.path);

              if (link.hasDropdown) {
                return (
                  <div
                    key={link.name}
                    className="relative group py-2 shrink-0"
                    onMouseEnter={() => setServicesDropdown(true)}
                    onMouseLeave={() => setServicesDropdown(false)}
                  >
                    <Link
                      to={link.path}
                      onClick={() => setServicesDropdown(false)}
                      className={`flex items-center gap-1 transition-colors py-1 whitespace-nowrap ${
                        isActive ? 'text-white font-semibold' : 'text-white/75 hover:text-white'
                      }`}
                    >
                      <span>{link.name}</span>
                      <ChevronDown className="w-3.5 h-3.5 text-white/60 group-hover:rotate-180 transition-transform" />
                    </Link>

                    {/* Desktop Mega Menu Dropdown */}
                    {servicesDropdown && (
                      <div className="absolute top-full left-0 w-80 bg-[#171F2B] border border-white/15 rounded-2xl p-4 shadow-2xl backdrop-blur-xl animate-in fade-in slide-in-from-top-2 duration-150">
                        <div className="text-[10px] font-bold uppercase tracking-widest text-[#FCA5A5] mb-2 px-2">
                          Service Practice Areas
                        </div>
                        <div className="space-y-1">
                          {ALL_SERVICES.map((s) => (
                            <Link
                              key={s.id}
                              to={`/services/${s.slug}`}
                              className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-white/10 transition-colors group/item"
                            >
                              <div className="w-7 h-7 rounded-lg bg-white/10 flex items-center justify-center shrink-0 group-hover/item:bg-[#DC2626] transition-colors">
                                {renderServiceIcon(s.iconName)}
                              </div>
                              <div>
                                <div className="text-xs font-bold text-white group-hover/item:text-[#FCA5A5] transition-colors">
                                  {s.title}
                                </div>
                                <div className="text-[10px] text-white/50">{s.metrics} lift</div>
                              </div>
                            </Link>
                          ))}
                        </div>

                        <div className="pt-3 mt-2 border-t border-white/10 text-center">
                          <Link
                            to="/services"
                            onClick={() => setServicesDropdown(false)}
                            className="text-xs font-bold text-[#FCA5A5] hover:underline inline-flex items-center gap-1"
                          >
                            <span>View All Services</span>
                            <ArrowUpRight className="w-3 h-3" />
                          </Link>
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`transition-colors py-1 relative whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'text-white font-semibold after:content-[""] after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[2px] after:bg-[#EF4444]'
                      : 'text-white/75 hover:text-white'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </div>

          {/* Right Actions: CTA (sm+) & Hamburger (< md) */}
          <div className="flex items-center gap-2.5 shrink-0">
            <Link
              to="/contact"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 lg:px-5 py-2 lg:py-2.5 rounded-full text-xs lg:text-sm font-bold text-white bg-[#DC2626] hover:bg-[#B91C1C] hover:-translate-y-0.5 transition-all shadow-md shadow-[#DC2626]/25 whitespace-nowrap shrink-0"
            >
              <span>Let's talk</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>

            {/* Mobile & Small-Tablet Hamburger Button (< 768px) */}
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="flex md:hidden w-10 h-10 rounded-xl bg-white/5 border border-white/10 items-center justify-center text-white hover:bg-white/10 active:scale-95 transition-all focus:outline-none"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-5 h-5 text-white" /> : <Menu className="w-5 h-5 text-white" />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile & Small-Tablet Navigation Drawer (< 768px) */}
      {mobileOpen && (
        <div className="md:hidden fixed inset-0 z-50 animate-in fade-in duration-200">
          {/* Backdrop blur */}
          <div
            className="fixed inset-0 bg-black/75 backdrop-blur-md"
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />

          {/* Elevated Drawer Card */}
          <div className="fixed inset-x-3 sm:inset-x-auto sm:right-5 sm:w-[380px] top-16 sm:top-20 z-50 bg-[#151D28]/98 backdrop-blur-2xl border border-white/15 rounded-3xl p-5 sm:p-6 shadow-2xl text-white max-h-[calc(100vh-85px)] overflow-y-auto space-y-5 animate-in slide-in-from-top-4 duration-250">
            {/* Drawer Header */}
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <div className="flex items-center gap-2.5">
                <img
                  src="/assets/aistudio/logo-white-transparent.png"
                  alt="Appeereo"
                  className="h-7 w-7 object-contain"
                />
                <span className="text-base font-bold font-['Space_Grotesk'] text-white">
                  appeereo <span className="text-[#FCA5A5] text-xs uppercase tracking-wider">Nav</span>
                </span>
              </div>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white/80 hover:text-white cursor-pointer"
                aria-label="Close menu"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Primary Page Navigation */}
            <div className="space-y-1.5">
              {navLinks.map((link) => {
                const isActive =
                  link.path === '/'
                    ? location.pathname === '/'
                    : location.pathname.startsWith(link.path);

                if (link.hasDropdown) {
                  return (
                    <div key={link.name} className="space-y-1">
                      <div className="flex items-center justify-between">
                        <Link
                          to="/services"
                          onClick={() => setMobileOpen(false)}
                          className={`flex-1 py-2.5 px-3.5 rounded-xl text-sm font-bold transition-all ${
                            isActive
                              ? 'bg-[#DC2626] text-white shadow-md'
                              : 'text-white/90 hover:bg-white/5'
                          }`}
                        >
                          All Services
                        </Link>
                        <button
                          type="button"
                          onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                          className="w-10 h-10 flex items-center justify-center rounded-xl text-white/70 hover:text-white hover:bg-white/5 cursor-pointer"
                          aria-label="Toggle services list"
                        >
                          <ChevronDown
                            className={`w-4 h-4 transition-transform ${
                              mobileServicesOpen ? 'rotate-180 text-[#FCA5A5]' : ''
                            }`}
                          />
                        </button>
                      </div>

                      {/* Expandable Services Grid on Mobile */}
                      {mobileServicesOpen && (
                        <div className="pl-2 pr-1 py-2 grid grid-cols-1 sm:grid-cols-2 gap-1.5 bg-white/5 rounded-2xl border border-white/5">
                          {ALL_SERVICES.map((s) => (
                            <Link
                              key={s.id}
                              to={`/services/${s.slug}`}
                              onClick={() => setMobileOpen(false)}
                              className="flex items-center gap-2.5 p-2 rounded-xl hover:bg-white/10 text-xs font-semibold text-white/85"
                            >
                              <div className="w-6 h-6 rounded-lg bg-[#DC2626]/20 flex items-center justify-center shrink-0">
                                {renderServiceIcon(s.iconName, 'w-3 h-3 text-[#FCA5A5]')}
                              </div>
                              <span className="truncate">{s.title}</span>
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                }

                return (
                  <Link
                    key={link.name}
                    to={link.path}
                    onClick={() => setMobileOpen(false)}
                    className={`block py-2.5 px-3.5 rounded-xl text-sm font-bold transition-all ${
                      isActive
                        ? 'bg-[#DC2626] text-white shadow-md'
                        : 'text-white/90 hover:bg-white/5'
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </div>

            {/* Direct Action Hub */}
            <div className="pt-3 border-t border-white/10 space-y-2.5">
              <Link
                to="/contact"
                onClick={() => setMobileOpen(false)}
                className="w-full py-3.5 px-4 rounded-2xl bg-[#DC2626] hover:bg-[#B91C1C] text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg shadow-[#DC2626]/30 active:scale-[0.99] transition-transform"
              >
                <span>Book Free Growth Audit</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>

              <div className="grid grid-cols-2 gap-2 pt-1">
                <a
                  href="tel:+918107190955"
                  className="py-2.5 px-3 rounded-xl bg-white/5 border border-white/10 text-white/80 text-xs font-semibold flex items-center justify-center gap-1.5"
                >
                  <Phone className="w-3.5 h-3.5 text-[#FCA5A5]" />
                  <span>Call Us</span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenEnquiry();
                  }}
                  className="py-2.5 px-3 rounded-xl bg-white/5 border border-white/10 text-white/80 text-xs font-semibold flex items-center justify-center gap-1.5"
                >
                  <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                  <span>Quick Modal</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
