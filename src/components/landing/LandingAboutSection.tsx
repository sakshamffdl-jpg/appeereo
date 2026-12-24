import React from 'react';
import { ArrowUpRight, Sparkles, Compass, Layers } from 'lucide-react';

interface AboutSectionProps {
  onOpenEnquiry: () => void;
}

export const LandingAboutSection: React.FC<AboutSectionProps> = ({ onOpenEnquiry }) => {
  const pillars = [
    {
      icon: Sparkles,
      eyebrow: 'Who We Are',
      title: 'Agency Introduction',
      body: 'Appeereo Marketing is a modern digital marketing and creative growth agency helping ambitious businesses build authority, capture high-intent demand, and turn attention into measurable revenue.',
    },
    {
      icon: Compass,
      eyebrow: 'Our Vision',
      title: 'Built for Lasting Impact',
      body: 'To set the standard for transparent, strategy-led digital growth—where sharp brand storytelling, high-speed web engineering, and data-backed marketing work together under one roof.',
    },
    {
      icon: Layers,
      eyebrow: 'Our Edge',
      title: 'What Makes Appeereo Different',
      body: 'No layered account-manager runarounds or vanity metrics. You collaborate directly with senior strategists, designers, and marketers who ship quickly and optimize around real business outcomes.',
    },
  ];

  const stats = [
    { number: '120+', label: 'Brands Scaled', desc: 'Across tech, commerce, & services' },
    { number: '98%', label: 'Client Retention', desc: 'Long-term strategic partnerships' },
    { number: '$18M+', label: 'Revenue Generated', desc: 'Direct client pipeline impact' },
    { number: '4.9★', label: 'Client Satisfaction', desc: 'Verified client campaign score' },
  ];

  return (
    <section
      id="about"
      className="relative py-14 sm:py-20 lg:py-24 bg-[#0870D5] text-white overflow-hidden scroll-mt-20"
    >
      {/* Background Watermark A */}
      <span
        className="hidden sm:block absolute -right-10 -bottom-28 text-[340px] sm:text-[440px] font-extrabold font-['Space_Grotesk'] text-white/5 pointer-events-none select-none leading-none"
        aria-hidden="true"
      >
        A.
      </span>

      <div className="container mx-auto px-4 sm:px-6 max-w-[1180px] relative z-10 space-y-10 sm:space-y-12">
        {/* Main Modern Card Layout */}
        <div className="rounded-3xl bg-white text-[#10151D] p-6 sm:p-10 lg:p-12 shadow-2xl border border-white/40 space-y-8 sm:space-y-10">
          {/* Header & Official Introduction */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-end pb-8 border-b border-[rgba(16,21,29,0.08)]">
            <div className="lg:col-span-7 space-y-3.5">
              <div className="inline-flex items-center gap-2.5 text-[#0870D5] text-xs font-bold tracking-[2px] uppercase">
                <span className="w-6 h-[2px] bg-current inline-block" />
                About Appeereo
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-['Space_Grotesk'] leading-[1.08] tracking-tight text-[#10151D]">
                We don't do <span className="text-[#0870D5]">forgettable.</span> We do meaningful.
              </h2>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <p className="text-[#262C36] text-sm sm:text-base leading-relaxed font-medium">
                Where creative minds meet digital innovation. Appeereo empowers businesses with
                strategic digital marketing, compelling content creation, impactful branding, and
                performance-driven advertising.
              </p>
              <button
                type="button"
                onClick={onOpenEnquiry}
                className="inline-flex items-center justify-center gap-1.5 min-h-[40px] px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold text-white bg-[#0870D5] hover:bg-[#005FBD] hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 cursor-pointer active:scale-[0.99]"
              >
                <span>Let's work together</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* 3-Card Layout: Introduction, Vision & Difference */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
            {pillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <article
                  key={pillar.title}
                  className="rounded-2xl bg-[#F6F8FB] border border-[rgba(16,21,29,0.08)] p-5 sm:p-6 shadow-xs hover:shadow-lg hover:-translate-y-1 hover:border-[#0870D5]/30 transition-all duration-200 flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="w-11 h-11 rounded-xl bg-[#EAF4FF] text-[#0870D5] flex items-center justify-center">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-[10px] font-bold uppercase tracking-widest text-[#0870D5]/80">
                        {pillar.eyebrow}
                      </span>
                    </div>

                    <h3 className="text-lg sm:text-xl font-bold font-['Space_Grotesk'] text-[#10151D]">
                      {pillar.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-[#687383] leading-relaxed">
                      {pillar.body}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Impact Numbers Metrics Strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 lg:gap-8 pt-2">
          {stats.map((item, idx) => (
            <div
              key={idx}
              className="p-4 lg:p-0 rounded-2xl bg-white/10 lg:bg-transparent border border-white/15 lg:border-0 space-y-1"
            >
              <div className="text-2xl sm:text-3xl lg:text-5xl font-extrabold font-['Space_Grotesk'] tracking-tight text-white tabular-nums">
                {item.number}
              </div>
              <div className="text-[11px] sm:text-xs lg:text-sm font-bold text-[#C5E4FF] uppercase tracking-wider">
                {item.label}
              </div>
              <div className="text-[10px] sm:text-xs text-white/75 leading-snug">
                {item.desc}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
