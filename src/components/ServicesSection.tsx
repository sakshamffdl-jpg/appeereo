import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Search,
  Share2,
  Palette,
  Target,
  Code2,
  Zap,
  ArrowUpRight,
  CheckCircle2,
  Sparkles,
  ArrowRight,
} from 'lucide-react';
import { ALL_SERVICES } from '../data/siteData.ts';

interface ServicesSectionProps {
  onSelectService: (serviceName: string) => void;
  selectedCategory?: 'all' | 'search' | 'creative' | 'web';
  onCategoryChange?: (category: 'all' | 'search' | 'creative' | 'web') => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onSelectService,
  selectedCategory: controlledCategory,
  onCategoryChange,
}) => {
  const [internalCategory, setInternalCategory] = useState<'all' | 'search' | 'creative' | 'web'>('all');
  const selectedCategory = controlledCategory ?? internalCategory;
  const setSelectedCategory = (cat: 'all' | 'search' | 'creative' | 'web') => {
    if (onCategoryChange) {
      onCategoryChange(cat);
    } else {
      setInternalCategory(cat);
    }
  };

  const renderIcon = (name: string) => {
    switch (name) {
      case 'Search':
        return <Search className="w-5 h-5 text-[#0870D5]" />;
      case 'Share2':
        return <Share2 className="w-5 h-5 text-[#0870D5]" />;
      case 'Palette':
        return <Palette className="w-5 h-5 text-[#0870D5]" />;
      case 'Target':
        return <Target className="w-5 h-5 text-[#0870D5]" />;
      case 'Code2':
        return <Code2 className="w-5 h-5 text-[#0870D5]" />;
      default:
        return <Zap className="w-5 h-5 text-[#0870D5]" />;
    }
  };

  const filteredServices =
    selectedCategory === 'all'
      ? ALL_SERVICES
      : ALL_SERVICES.filter((s) => s.category === selectedCategory);

  return (
    <section id="services" className="py-14 sm:py-20 lg:py-24 bg-[#F6F8FB] relative scroll-mt-20">
      <div className="container mx-auto px-4 sm:px-5 max-w-[1180px]">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 mb-8 sm:mb-12">
          <div>
            <div className="inline-flex items-center gap-2.5 text-[#0870D5] text-xs font-bold tracking-[2px] uppercase mb-3">
              <span className="w-6 h-[2px] bg-current inline-block" />
              WHAT WE DO
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold font-['Space_Grotesk'] text-[#10151D] leading-[1.08] tracking-tight max-w-2xl">
              Good ideas require <span className="text-[#0870D5]">excellent delivery.</span>
            </h2>
          </div>
          <div className="space-y-3 max-w-md">
            <p className="text-[#687383] text-sm sm:text-base leading-relaxed">
              As a multi-disciplined digital marketing agency we support businesses to establish,
              promote and develop their brands and successfully grow their business. By blending
              strategy, creativity and technology with data analysis, we provide effective business
              solutions.
            </p>
            <Link
              to="/services"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0870D5] hover:underline"
            >
              <span>View All Services Page</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Category Navigation Bar (Horizontally scrollable on mobile) */}
        <div className="flex items-center overflow-x-auto no-scrollbar scroll-smooth gap-2 sm:gap-3 mb-10 pb-2 -mx-5 px-5 sm:mx-0 sm:px-0 sm:flex-wrap border-b border-[rgba(16,21,29,0.08)]">
          <span className="text-xs font-bold uppercase tracking-wider text-[#687383] mr-1 shrink-0 hidden sm:inline">
            Categories:
          </span>
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            className={`shrink-0 whitespace-nowrap min-h-[44px] px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer flex items-center justify-center ${
              selectedCategory === 'all'
                ? 'bg-[#0870D5] text-white shadow-md shadow-[#0870D5]/20'
                : 'bg-white text-[#687383] hover:text-[#10151D] border border-gray-200 hover:border-gray-300'
            }`}
          >
            All Services ({ALL_SERVICES.length})
          </button>
          <button
            type="button"
            onClick={() => setSelectedCategory('search')}
            className={`shrink-0 whitespace-nowrap min-h-[44px] px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer flex items-center justify-center ${
              selectedCategory === 'search'
                ? 'bg-[#0870D5] text-white shadow-md shadow-[#0870D5]/20'
                : 'bg-white text-[#687383] hover:text-[#10151D] border border-gray-200 hover:border-gray-300'
            }`}
          >
            Search & Performance
          </button>
          <button
            type="button"
            onClick={() => setSelectedCategory('creative')}
            className={`shrink-0 whitespace-nowrap min-h-[44px] px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer flex items-center justify-center ${
              selectedCategory === 'creative'
                ? 'bg-[#0870D5] text-white shadow-md shadow-[#0870D5]/20'
                : 'bg-white text-[#687383] hover:text-[#10151D] border border-gray-200 hover:border-gray-300'
            }`}
          >
            Creative & Social
          </button>
          <button
            type="button"
            onClick={() => setSelectedCategory('web')}
            className={`shrink-0 whitespace-nowrap min-h-[44px] px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer flex items-center justify-center ${
              selectedCategory === 'web'
                ? 'bg-[#0870D5] text-white shadow-md shadow-[#0870D5]/20'
                : 'bg-white text-[#687383] hover:text-[#10151D] border border-gray-200 hover:border-gray-300'
            }`}
          >
            Development & Strategy
          </button>
        </div>

        {/* Responsive Service Grid */}
        <div id="services-grid" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7 scroll-mt-24">
          {filteredServices.map((service) => (
            <article
              key={service.id}
              className="group bg-white rounded-2xl border border-[rgba(16,21,29,0.12)] overflow-hidden flex flex-col justify-between hover:-translate-y-2 hover:shadow-2xl hover:shadow-[#1c304b]/10 hover:border-[#0870D5]/40 transition-all duration-300"
            >
              <div>
                {/* Visual Imagery */}
                <div className="relative h-44 sm:h-48 w-full overflow-hidden bg-slate-900">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#10151D] via-transparent to-black/20" />

                  {/* Category Pill Tag */}
                  <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-md text-[11px] font-bold uppercase tracking-wider bg-black/60 text-white backdrop-blur-md border border-white/10">
                    {service.categoryLabel}
                  </span>

                  {/* Service Number */}
                  <span className="absolute top-3.5 right-3.5 text-xs font-bold text-white/90 bg-[#0870D5]/80 backdrop-blur-md px-2.5 py-1 rounded-md font-mono">
                    {service.number}
                  </span>

                  {/* Impact Metric Floating Tag */}
                  <div className="absolute bottom-3 left-3.5 flex items-center gap-1.5 text-xs font-semibold text-white bg-[#0870D5] px-2.5 py-1 rounded-lg shadow-md">
                    <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                    <span>{service.metrics} {service.metricsLabel}</span>
                  </div>
                </div>

                {/* Content Box */}
                <div className="p-5 sm:p-6">
                  {/* Icon Header */}
                  <div className="w-12 h-12 rounded-xl bg-[#EAF4FF] flex items-center justify-center mb-4 group-hover:bg-[#0870D5] group-hover:text-white transition-colors duration-200">
                    <div className="group-hover:brightness-0 group-hover:invert transition-all">
                      {renderIcon(service.iconName)}
                    </div>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold font-['Space_Grotesk'] text-[#10151D] mb-2.5">
                    <Link
                      to={`/services/${service.slug}`}
                      className="hover:text-[#0870D5] transition-colors"
                    >
                      {service.title}
                    </Link>
                  </h3>

                  <p className="text-[#687383] text-sm leading-relaxed mb-5">
                    {service.description}
                  </p>

                  {/* Service Deliverables List */}
                  <div className="pt-2 border-t border-gray-100 mb-6">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-[#687383] mb-2">
                      Services include:
                    </div>
                    <ul className="space-y-2">
                      {service.features.slice(0, 3).map((feature, idx) => (
                        <li key={idx} className="flex items-center gap-2 text-xs text-[#262C36] font-medium">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#0870D5] shrink-0" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Action Button Footer */}
              <div className="p-5 sm:p-6 pt-0">
                <div className="grid grid-cols-2 gap-2">
                  <Link
                    to={`/services/${service.slug}`}
                    className="inline-flex items-center justify-center gap-1 min-h-[38px] py-2 px-2.5 rounded-lg text-[11px] sm:text-xs font-bold text-white bg-[#0870D5] hover:bg-[#005FBD] transition-all group/btn active:scale-[0.99] whitespace-nowrap"
                  >
                    <span>Explore Scope</span>
                    <ArrowRight className="w-3 h-3 shrink-0 group-hover/btn:translate-x-0.5 transition-transform" />
                  </Link>

                  <button
                    type="button"
                    onClick={() => onSelectService(service.title)}
                    className="inline-flex items-center justify-center gap-1 min-h-[38px] py-2 px-2.5 rounded-lg text-[11px] sm:text-xs font-bold text-[#0870D5] bg-[#EAF4FF] hover:bg-[#0870D5] hover:text-white transition-all cursor-pointer active:scale-[0.99] whitespace-nowrap"
                  >
                    <span>Get Quote</span>
                    <ArrowUpRight className="w-3 h-3 shrink-0" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom Banner */}
        <div className="mt-14 p-5 sm:p-7 lg:p-8 rounded-2xl bg-white border border-[rgba(16,21,29,0.12)] flex flex-col md:flex-row md:items-center justify-between gap-5 shadow-sm">
          <div className="space-y-1 text-center md:text-left">
            <h4 className="text-lg sm:text-xl font-bold font-['Space_Grotesk'] text-[#10151D]">
              Looking for a custom cross-channel growth package?
            </h4>
            <p className="text-xs sm:text-sm text-[#687383]">
              We craft modular campaigns combining SEO, Paid Ads, and Web Conversion for maximum velocity.
            </p>
          </div>
          <div className="flex flex-row items-center justify-center md:justify-end gap-2 shrink-0">
            <Link
              to="/services"
              className="inline-flex items-center justify-center min-h-[38px] px-3.5 sm:px-4 py-2 rounded-full border border-gray-300 hover:border-[#0870D5] text-[11px] sm:text-xs font-bold text-[#10151D] transition-colors whitespace-nowrap shrink-0"
            >
              View All Services
            </Link>
            <button
              type="button"
              onClick={() => onSelectService('Custom Growth Strategy')}
              className="inline-flex items-center justify-center gap-1 min-h-[38px] px-3.5 sm:px-5 py-2 rounded-full bg-[#0870D5] hover:bg-[#005FBD] text-white font-bold text-[11px] sm:text-xs transition-all duration-200 shadow-md shadow-[#0870D5]/25 cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>Request Strategy</span>
              <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
