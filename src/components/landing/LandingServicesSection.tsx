import React from 'react';
import {
  Code2,
  Search,
  Share2,
  Sparkles,
  Palette,
  PenTool,
  Target,
  ArrowUpRight,
  CheckCircle2,
} from 'lucide-react';
import { LANDING_SERVICES, LandingServiceCard } from '../../data/siteData.ts';

interface ServicesSectionProps {
  onSelectService: (serviceName: string) => void;
}

export const LandingServicesSection: React.FC<ServicesSectionProps> = ({ onSelectService }) => {
  const renderIcon = (name: LandingServiceCard['iconName']) => {
    const cls = 'w-5 h-5 text-[#0870D5] group-hover:text-white transition-colors duration-200';
    switch (name) {
      case 'Code2':
        return <Code2 className={cls} />;
      case 'Search':
        return <Search className={cls} />;
      case 'Share2':
        return <Share2 className={cls} />;
      case 'Sparkles':
        return <Sparkles className={cls} />;
      case 'Palette':
        return <Palette className={cls} />;
      case 'PenTool':
        return <PenTool className={cls} />;
      case 'Target':
        return <Target className={cls} />;
    }
  };

  return (
    <section id="services" className="py-14 sm:py-20 lg:py-24 bg-[#F6F8FB] relative scroll-mt-20">
      <div className="container mx-auto px-4 sm:px-6 max-w-[1180px]">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 mb-10 sm:mb-12">
          <div>
            <div className="inline-flex items-center gap-2.5 text-[#0870D5] text-xs font-bold tracking-[2px] uppercase mb-3">
              <span className="w-6 h-[2px] bg-current inline-block" />
              Our Services
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-['Space_Grotesk'] text-[#10151D] leading-[1.08] tracking-tight max-w-2xl">
              Good ideas deserve <span className="text-[#0870D5]">great execution.</span>
            </h2>
          </div>

          <p className="text-[#687383] text-sm sm:text-base leading-relaxed max-w-sm">
            Everything your brand needs to build attention, earn trust, and turn digital activity
            into real business momentum.
          </p>
        </div>

        {/* Clean Services Grid (7 Core Services) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {LANDING_SERVICES.map((service) => (
            <article
              key={service.id}
              className="group bg-white rounded-2xl border border-[rgba(16,21,29,0.1)] p-6 shadow-xs hover:-translate-y-1.5 hover:shadow-xl hover:shadow-[#10151D]/5 hover:border-[#0870D5]/40 transition-all duration-300 flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="w-12 h-12 rounded-xl bg-[#EAF4FF] group-hover:bg-[#0870D5] flex items-center justify-center transition-colors duration-200 shrink-0">
                    {renderIcon(service.iconName)}
                  </div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#0870D5] bg-[#EAF4FF] px-2.5 py-1 rounded-full">
                    {service.tag}
                  </span>
                </div>

                <div>
                  <h3 className="text-xl font-bold font-['Space_Grotesk'] text-[#10151D] group-hover:text-[#0870D5] transition-colors mb-2">
                    {service.title}
                  </h3>
                  <p className="text-[#687383] text-sm leading-relaxed">
                    {service.description}
                  </p>
                </div>

                <ul className="space-y-2 pt-3 border-t border-gray-100">
                  {service.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 text-xs text-[#262C36] font-medium"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#0870D5] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-5 mt-5 border-t border-gray-100">
                <button
                  type="button"
                  onClick={() => onSelectService(service.title)}
                  className="w-full inline-flex items-center justify-center gap-1.5 min-h-[42px] px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-[#0870D5] bg-[#EAF4FF] hover:bg-[#0870D5] hover:text-white transition-all cursor-pointer active:scale-[0.99]"
                >
                  <span>Know More</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </article>
          ))}

          {/* Custom Growth Banner Card spanning remaining space on desktop */}
          <article className="sm:col-span-2 lg:col-span-2 rounded-2xl bg-[#10151D] text-white p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6 border border-white/10 shadow-lg relative overflow-hidden">
            <div
              className="absolute -right-12 -bottom-12 w-48 h-48 rounded-full bg-[#0870D5]/25 blur-2xl pointer-events-none"
              aria-hidden="true"
            />
            <div className="space-y-2 relative z-10 max-w-lg">
              <div className="text-[11px] font-bold uppercase tracking-[2px] text-[#82C1FF]">
                Tailored Growth Plans
              </div>
              <h3 className="text-xl sm:text-2xl font-bold font-['Space_Grotesk'] text-white">
                Need a combined multi-channel digital strategy?
              </h3>
              <p className="text-xs sm:text-sm text-white/70 leading-relaxed">
                Combine Website Development, SEO, Social Media, and Paid Advertising into one
                focused growth roadmap built around your business goals.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onSelectService('Custom Growth Strategy')}
              className="relative z-10 inline-flex items-center justify-center gap-1.5 min-h-[44px] px-6 py-3 rounded-full bg-[#0870D5] hover:bg-[#005FBD] text-white font-bold text-xs sm:text-sm transition-all shadow-md shadow-[#0870D5]/30 cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>Know More</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </article>
        </div>
      </div>
    </section>
  );
};
