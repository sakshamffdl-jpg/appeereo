import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  ShieldCheck,
  Award,
  Sparkles,
  Users2,
  TrendingUp,
  Target,
  Clock,
  Compass,
} from 'lucide-react';

interface AboutPageProps {
  onOpenEnquiry: (serviceName?: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onOpenEnquiry }) => {
  const stats = [
    { number: '120+', label: 'Brands Scaled', detail: 'Across North America, Europe, & APAC' },
    { number: '98%', label: 'Client Retention', detail: 'Multi-year strategic retainer partnerships' },
    { number: '$18M+', label: 'Revenue Generated', detail: 'Attributable pipeline across client campaigns' },
    { number: '4.9★', label: 'Average Client Rating', detail: 'Verified client reviews and satisfaction' },
  ];

  const values = [
    {
      title: 'Radical Transparency',
      desc: 'No hidden markups, no vague vanity metrics. We give you raw access to campaign data, ad spend, and conversion economics.',
      icon: ShieldCheck,
    },
    {
      title: 'Craft Without Fluff',
      desc: 'We obsess over the details: clean typographic hierarchy, sub-second web speeds, and thumb-stopping visual hooks that convert.',
      icon: Sparkles,
    },
    {
      title: 'Attribution-First Mindset',
      desc: 'Views and impressions don’t pay the bills. Every marketing initiative is measured against CAC, pipeline volume, and customer LTV.',
      icon: TrendingUp,
    },
    {
      title: 'Founder-Level Ownership',
      desc: 'We treat your business as our own reputation. Direct access to senior growth leads, with zero bureaucratic runaround.',
      icon: Target,
    },
  ];

  const milestones = [
    {
      year: 'Phase 1: Inception',
      title: 'Built to Fix Broken Agency Models',
      desc: 'Founded with a singular mission: eliminate high-overhead agency layers and deliver agile, high-performance digital marketing directly to ambitious founders.',
    },
    {
      year: 'Phase 2: Scale',
      title: 'Expanding Cross-Channel Disciplines',
      desc: 'Integrated full-stack Jamstack web development with deep technical SEO and programmatic Meta/Google paid media engines.',
    },
    {
      year: 'Phase 3: Impact',
      title: 'Crossing $18M in Client Impact',
      desc: 'Partnered with over 120 brands globally, driving category leadership across B2B SaaS, consumer commerce, and high-growth services.',
    },
  ];

  return (
    <div className="pt-20 sm:pt-24 pb-16 sm:pb-24 bg-[#F6F8FB]">
      {/* Top Breadcrumb */}
      <div className="container mx-auto px-4 sm:px-5 max-w-[1180px] pt-4 sm:pt-6 mb-5 sm:mb-8">
        <div className="flex items-center gap-2 text-xs font-semibold text-[#687383]">
          <Link to="/" className="hover:text-[#0870D5] transition-colors">
            Home
          </Link>
          <span>/</span>
          <span className="text-[#10151D]">About Appeereo</span>
        </div>
      </div>

      {/* Hero Manifesto */}
      <section className="container mx-auto px-4 sm:px-5 max-w-[1180px] mb-12 sm:mb-20">
        <div className="rounded-3xl bg-[#0870D5] text-white p-5 sm:p-14 lg:p-16 relative overflow-hidden shadow-2xl">
          {/* Watermark A */}
          <span
            className="hidden sm:block absolute -right-8 -bottom-24 text-[360px] font-black font-['Space_Grotesk'] text-white/5 pointer-events-none select-none leading-none"
            aria-hidden="true"
          >
            A.
          </span>

          <div className="max-w-3xl relative z-10 space-y-5 sm:space-y-6">
            <div className="flex items-center gap-3.5 mb-2">
              <img
                src="/assets/aistudio/logo-white-transparent.png"
                alt="Appeereo Official Monogram"
                className="w-10 h-10 sm:w-12 sm:h-12 object-contain shrink-0 drop-shadow-[0_4px_16px_rgba(255,255,255,0.35)]"
              />
              <div className="inline-flex items-center gap-2.5 text-[#C5E4FF] text-xs font-bold tracking-[2px] uppercase">
                <span className="w-4 h-[2px] bg-current inline-block" />
                The Appeereo Story
              </div>
            </div>

            <h1 className="text-[28px] sm:text-5xl lg:text-6xl font-bold font-['Space_Grotesk'] leading-[1.08] tracking-tight">
              We build unfair commercial advantage for brands that <br className="hidden sm:inline" />
              <span className="text-[#B9E0FF]">refuse to be ignored.</span>
            </h1>

            <p className="text-white/85 text-base sm:text-lg leading-relaxed font-normal">
              The modern digital landscape is saturated with generic templates, hollow buzzwords, and
              unaccountable agencies. Appeereo was born out of a relentless belief that ambitious
              businesses deserve better: world-class aesthetic craft backed by ruthless mathematical
              data.
            </p>

            <div className="pt-2 flex flex-col sm:flex-row gap-3 sm:gap-4">
              <button
                type="button"
                onClick={() => onOpenEnquiry('Partner with Appeereo')}
                className="w-full sm:w-auto inline-flex items-center justify-center min-h-[48px] px-8 py-4 rounded-full font-bold text-[#10151D] bg-white hover:bg-[#F6F8FB] hover:shadow-xl hover:-translate-y-0.5 transition-all cursor-pointer text-sm active:scale-[0.99]"
              >
                Start a Conversation ↗
              </button>
              <Link
                to="/services"
                className="w-full sm:w-auto inline-flex items-center justify-center min-h-[48px] px-7 py-4 rounded-full font-bold text-white border border-white/40 hover:bg-white/10 transition-all text-sm active:scale-[0.99]"
              >
                View All Services →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Visual Photography & Culture Grid */}
      <section className="container mx-auto px-4 sm:px-5 max-w-[1180px] mb-12 sm:mb-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-6 items-center">
          <div className="md:col-span-7 rounded-3xl overflow-hidden border border-[rgba(16,21,29,0.12)] shadow-md h-[250px] sm:h-[380px] relative">
            <img
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80"
              alt="Appeereo Strategy War Room"
              className="w-full h-full object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex items-end p-5 sm:p-6">
              <div className="text-white">
                <span className="text-xs uppercase font-bold tracking-widest text-[#82C1FF]">
                  Collaborative Strategy Sprints
                </span>
                <p className="text-sm font-semibold mt-1">
                  Engineers, media buyers, and designers working side-by-side on your campaigns.
                </p>
              </div>
            </div>
          </div>

          <div className="md:col-span-5 grid grid-cols-2 md:grid-cols-1 gap-4 sm:gap-6">
            <div className="rounded-2xl sm:rounded-3xl overflow-hidden border border-[rgba(16,21,29,0.12)] shadow-md h-[140px] sm:h-[180px]">
              <img
                src="https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=800&q=80"
                alt="Creative Design Lab"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
            <div className="rounded-2xl sm:rounded-3xl overflow-hidden border border-[rgba(16,21,29,0.12)] shadow-md h-[140px] sm:h-[180px]">
              <img
                src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=800&q=80"
                alt="Performance Analysis"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Verified Stats Counter */}
      <section className="container mx-auto px-4 sm:px-5 max-w-[1180px] mb-12 sm:mb-20">
        <div className="bg-white rounded-3xl p-5 sm:p-12 border border-[rgba(16,21,29,0.12)] shadow-sm">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-8">
            {stats.map((item, idx) => (
              <div key={idx} className="space-y-1 sm:space-y-1.5 border-l-2 border-[#0870D5] pl-3.5 sm:pl-5">
                <div className="text-2xl sm:text-5xl font-extrabold font-['Space_Grotesk'] text-[#10151D] tabular-nums">
                  {item.number}
                </div>
                <div className="text-xs sm:text-sm font-bold text-[#0870D5] uppercase tracking-wider">
                  {item.label}
                </div>
                <div className="text-[11px] sm:text-xs text-[#687383]">{item.detail}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4 Non-Negotiable Core Values */}
      <section className="container mx-auto px-4 sm:px-5 max-w-[1180px] mb-12 sm:mb-20">
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-14">
          <div className="text-xs font-bold uppercase tracking-widest text-[#0870D5] mb-2">
            Our DNA
          </div>
          <h2 className="text-2xl sm:text-4xl font-bold font-['Space_Grotesk'] text-[#10151D]">
            The Principles That Govern Every Decision
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {values.map((val, idx) => {
            const Icon = val.icon;
            return (
              <div
                key={idx}
                className="p-5 sm:p-7 rounded-3xl bg-white border border-[rgba(16,21,29,0.12)] shadow-sm hover:-translate-y-1 hover:border-[#0870D5]/50 transition-all space-y-3 sm:space-y-4"
              >
                <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-[#EAF4FF] text-[#0870D5] flex items-center justify-center font-bold">
                  <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-[#0870D5]" />
                </div>
                <h3 className="text-lg sm:text-xl font-bold font-['Space_Grotesk'] text-[#10151D]">
                  {val.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#687383] leading-relaxed">{val.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Milestones Timeline */}
      <section className="container mx-auto px-4 sm:px-5 max-w-[960px] mb-12 sm:mb-20">
        <div className="text-center mb-8 sm:mb-12">
          <div className="text-xs font-bold uppercase tracking-widest text-[#0870D5] mb-2">
            The Journey
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold font-['Space_Grotesk'] text-[#10151D]">
            How Appeereo Evolved
          </h2>
        </div>

        <div className="space-y-4 sm:space-y-6">
          {milestones.map((m, idx) => (
            <div
              key={idx}
              className="p-5 sm:p-7 rounded-2xl bg-white border border-[rgba(16,21,29,0.12)] flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-6 shadow-sm"
            >
              <div className="sm:w-1/3">
                <span className="text-xs font-bold uppercase text-[#0870D5] bg-[#EAF4FF] px-3 py-1 rounded-md inline-block mb-1">
                  {m.year}
                </span>
                <h3 className="text-base sm:text-lg font-bold font-['Space_Grotesk'] text-[#10151D] mt-2">
                  {m.title}
                </h3>
              </div>
              <div className="sm:w-2/3 text-xs sm:text-sm text-[#687383] leading-relaxed">
                {m.desc}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Call to Partner */}
      <section className="container mx-auto px-4 sm:px-5 max-w-[1180px]">
        <div className="rounded-3xl bg-[#10151D] text-white p-6 sm:p-12 border border-white/10 text-center space-y-5 shadow-2xl">
          <h3 className="text-2xl sm:text-4xl font-bold font-['Space_Grotesk']">
            Ready to Build a Brand Impossible to Ignore?
          </h3>
          <p className="text-white/70 text-xs sm:text-sm max-w-xl mx-auto leading-relaxed">
            We partner with a limited roster of brands each quarter to ensure uncompromised quality
            and focus. Let's see if we're a mutual fit.
          </p>
          <div>
            <button
              type="button"
              onClick={() => onOpenEnquiry('About Page CTA')}
              className="w-full sm:w-auto inline-flex items-center justify-center px-7 py-3 rounded-xl font-bold text-white bg-[#0870D5] hover:bg-[#005FBD] transition-all shadow-md shadow-[#0870D5]/25 cursor-pointer text-sm active:scale-[0.99]"
            >
              Schedule Discovery Call ↗
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
