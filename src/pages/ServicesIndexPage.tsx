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
  Calculator,
  ArrowRight,
  Layers,
} from 'lucide-react';
import { ALL_SERVICES } from '../data/siteData.ts';

interface ServicesIndexPageProps {
  onOpenEnquiry: (serviceName?: string) => void;
}

const GROWTH_STACKS = [
  {
    name: 'Brand & Launch Stack',
    combination: 'Branding & Design + Website Development',
    idealFor: 'New ventures and rebranding companies establishing category authority.',
    timeline: '3–5 weeks',
    packageTitle: 'Brand & Launch Stack (Branding + Website)',
  },
  {
    name: 'Organic Demand Stack',
    combination: 'SEO & Search Growth + Content & Strategy',
    idealFor: 'Businesses building compounding search traffic and inbound pipeline.',
    timeline: 'Ongoing monthly sprint',
    packageTitle: 'Organic Demand Stack (SEO + Content)',
  },
  {
    name: 'Paid Acceleration Stack',
    combination: 'Paid Advertising (PPC) + Social Media Marketing',
    idealFor: 'Growth teams scaling lead volume and brand recall across Meta & Google.',
    timeline: 'Launch within 5 days',
    packageTitle: 'Paid Acceleration Stack (Ads + Social)',
  },
];

export const ServicesIndexPage: React.FC<ServicesIndexPageProps> = ({ onOpenEnquiry }) => {
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'search' | 'creative' | 'web'>('all');
  const [monthlyBudget, setMonthlyBudget] = useState<number>(75000);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const filteredServices =
    selectedCategory === 'all'
      ? ALL_SERVICES
      : ALL_SERVICES.filter((s) => s.category === selectedCategory);

  const renderIcon = (name: string, className = 'w-5 h-5 text-[#DC2626]') => {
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

  const estimatedLeads = Math.round((monthlyBudget / 1000) * 0.95);
  const estimatedReach = Math.round((monthlyBudget / 100) * 1.8);

  return (
    <div className="pt-20 sm:pt-24 pb-16 sm:pb-24 bg-[#F6F8FB]">
      {/* Breadcrumb */}
      <div className="container mx-auto px-4 sm:px-5 max-w-[1180px] pt-4 sm:pt-6 mb-5 sm:mb-8">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-semibold text-[#687383]">
          <Link to="/" className="hover:text-[#DC2626] transition-colors">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-[#10151D]">Services</span>
        </nav>
      </div>

      {/* Dedicated Services Hero Banner */}
      <section className="container mx-auto px-4 sm:px-5 max-w-[1180px] mb-10 sm:mb-14">
        <div className="rounded-3xl bg-[radial-gradient(circle_at_85%_20%,rgba(220, 38, 38,0.42),transparent_42%),linear-gradient(135deg,#10151D,#29151A)] text-white p-5 sm:p-12 lg:p-14 border border-white/10 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-8 items-end">
            <div className="lg:col-span-8 space-y-4 sm:space-y-5">
              <div className="inline-flex items-center gap-2.5 text-[#FCA5A5] text-xs font-bold tracking-[2px] uppercase">
                <span className="w-5 h-[2px] bg-current inline-block" />
                Appeereo Practice Areas
              </div>
              <h1 className="text-[28px] sm:text-5xl lg:text-6xl font-bold font-['Space_Grotesk'] tracking-tight leading-[1.08] text-balance">
                Full-spectrum digital <br className="hidden sm:inline" />
                <span className="text-[#F87171]">growth services.</span>
              </h1>
              <p className="text-white/75 text-sm sm:text-lg max-w-2xl leading-relaxed">
                Explore each practice area in depth—including deliverables, transparent pricing
                tiers, timelines, and expected commercial impact.
              </p>
              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() =>
                    document.getElementById('all-services-grid')?.scrollIntoView({ behavior: 'smooth' })
                  }
                  className="w-full sm:w-auto min-h-[44px] px-6 py-3 rounded-xl font-bold text-sm text-white bg-[#DC2626] hover:bg-[#B91C1C] transition-colors cursor-pointer whitespace-nowrap"
                >
                  Browse All {ALL_SERVICES.length} Services
                </button>
                <button
                  type="button"
                  onClick={() =>
                    document.getElementById('budget-simulator')?.scrollIntoView({ behavior: 'smooth' })
                  }
                  className="w-full sm:w-auto min-h-[44px] px-6 py-3 rounded-xl font-bold text-sm text-white border border-white/25 hover:bg-white/10 transition-colors cursor-pointer whitespace-nowrap"
                >
                  Estimate Monthly Budget
                </button>
              </div>
            </div>

            <div className="lg:col-span-4 grid grid-cols-2 gap-3">
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                <div className="text-2xl sm:text-3xl font-bold font-['Space_Grotesk'] text-white tabular-nums">
                  {ALL_SERVICES.length}
                </div>
                <div className="text-xs text-white/70 mt-1">Core growth disciplines</div>
              </div>
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                <div className="text-2xl sm:text-3xl font-bold font-['Space_Grotesk'] text-[#FCA5A5] tabular-nums">
                  3–5d
                </div>
                <div className="text-xs text-white/70 mt-1">Sprint onboarding speed</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 sm:px-5 max-w-[1180px]">
        {/* Category Filter Tabs */}
        <div
          id="all-services-grid"
          className="scroll-mt-24 flex items-center overflow-x-auto no-scrollbar scroll-smooth gap-2 sm:gap-3 mb-7 sm:mb-10 pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap border-b border-[rgba(16,21,29,0.08)]"
        >
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            className={`shrink-0 whitespace-nowrap min-h-[44px] px-4 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer flex items-center justify-center ${
              selectedCategory === 'all'
                ? 'bg-[#DC2626] text-white shadow-md shadow-[#DC2626]/20'
                : 'bg-white text-[#687383] hover:text-[#10151D] border border-gray-200'
            }`}
          >
            All Disciplines ({ALL_SERVICES.length})
          </button>
          <button
            type="button"
            onClick={() => setSelectedCategory('search')}
            className={`shrink-0 whitespace-nowrap min-h-[44px] px-4 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer flex items-center justify-center ${
              selectedCategory === 'search'
                ? 'bg-[#DC2626] text-white shadow-md shadow-[#DC2626]/20'
                : 'bg-white text-[#687383] hover:text-[#10151D] border border-gray-200'
            }`}
          >
            Search & Performance
          </button>
          <button
            type="button"
            onClick={() => setSelectedCategory('creative')}
            className={`shrink-0 whitespace-nowrap min-h-[44px] px-4 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer flex items-center justify-center ${
              selectedCategory === 'creative'
                ? 'bg-[#DC2626] text-white shadow-md shadow-[#DC2626]/20'
                : 'bg-white text-[#687383] hover:text-[#10151D] border border-gray-200'
            }`}
          >
            Creative & Social
          </button>
          <button
            type="button"
            onClick={() => setSelectedCategory('web')}
            className={`shrink-0 whitespace-nowrap min-h-[44px] px-4 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer flex items-center justify-center ${
              selectedCategory === 'web'
                ? 'bg-[#DC2626] text-white shadow-md shadow-[#DC2626]/20'
                : 'bg-white text-[#687383] hover:text-[#10151D] border border-gray-200'
            }`}
          >
            Development & Strategy
          </button>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-7 mb-14 sm:mb-20">
          {filteredServices.map((service) => {
            const startingPrice = service.pricingTiers[0]?.price;
            const startingPeriod = service.pricingTiers[0]?.period;
            const imageFailed = failedImages[service.id];

            return (
              <article
                key={service.id}
                className="group bg-white rounded-2xl border border-[rgba(16,21,29,0.12)] overflow-hidden flex flex-col justify-between hover:-translate-y-1.5 hover:shadow-xl hover:border-[#DC2626]/40 transition-all duration-200"
              >
                <div>
                  {/* Visual Header */}
                  <div className="relative h-44 sm:h-48 w-full overflow-hidden bg-[#151E2B]">
                    {!imageFailed ? (
                      <img
                        src={service.image}
                        alt={service.title}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [service.id]: true }))
                        }
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90"
                        loading="lazy"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#17263A] to-[#0E1622] text-white/80">
                        {renderIcon(service.iconName, 'w-8 h-8 text-[#F87171]')}
                        <span className="text-xs font-semibold">{service.title}</span>
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#10151D]/85 via-[#10151D]/20 to-transparent" />
                    <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-white">
                      <span className="text-xs font-semibold text-[#FCA5A5]">
                        {service.metrics} {service.metricsLabel}
                      </span>
                      <span className="text-xs font-mono text-white/75 tabular-nums">
                        {service.number.split('/')[0].trim()}
                      </span>
                    </div>
                  </div>

                  {/* Content Body */}
                  <div className="p-4 sm:p-6">
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#687383] font-medium">
                        <span>{service.categoryLabel}</span>
                        {startingPrice && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="text-[#10151D] font-semibold tabular-nums">
                              From {startingPrice} {startingPeriod}
                            </span>
                          </>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-3 mb-2.5">
                      <div className="w-10 h-10 rounded-xl bg-[#FEF2F2] flex items-center justify-center shrink-0 group-hover:bg-[#DC2626] transition-colors">
                        <div className="group-hover:brightness-0 group-hover:invert transition-all">
                          {renderIcon(service.iconName)}
                        </div>
                      </div>
                      <h2 className="text-lg sm:text-xl font-bold font-['Space_Grotesk'] text-[#10151D]">
                        <Link
                          to={`/services/${service.slug}`}
                          className="hover:text-[#DC2626] transition-colors"
                        >
                          {service.title}
                        </Link>
                      </h2>
                    </div>

                    <p className="text-[#687383] text-sm leading-relaxed mb-5">
                      {service.description}
                    </p>

                    {/* Top Deliverables */}
                    <ul className="space-y-2 pt-3 border-t border-gray-100">
                      {service.features.slice(0, 3).map((feat, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-xs text-[#262C36]">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#DC2626] shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Action Footer */}
                <div className="p-4 sm:p-6 pt-0">
                  <div className="grid grid-cols-2 gap-2">
                    <Link
                      to={`/services/${service.slug}`}
                      className="inline-flex items-center justify-center gap-1 min-h-[38px] py-2 px-2.5 rounded-lg text-[11px] sm:text-xs font-bold text-white bg-[#DC2626] hover:bg-[#B91C1C] transition-all group/btn whitespace-nowrap"
                    >
                      <span>Explore Scope</span>
                      <ArrowRight className="w-3 h-3 shrink-0 group-hover/btn:translate-x-0.5 transition-transform" />
                    </Link>

                    <button
                      type="button"
                      onClick={() => onOpenEnquiry(service.title)}
                      className="inline-flex items-center justify-center gap-1 min-h-[38px] py-2 px-2.5 rounded-lg text-[11px] sm:text-xs font-bold text-[#DC2626] bg-[#FEF2F2] hover:bg-[#DC2626] hover:text-white transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <span>Get Quote</span>
                      <ArrowUpRight className="w-3 h-3 shrink-0" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Recommended Multi-Channel Stacks */}
        <section className="mb-14 sm:mb-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <div className="inline-flex items-center gap-2 text-[#DC2626] text-xs font-bold tracking-[2px] uppercase mb-2">
                <Layers className="w-4 h-4" />
                Combined Growth Stacks
              </div>
              <h2 className="text-2xl sm:text-4xl font-bold font-['Space_Grotesk'] text-[#10151D] tracking-tight">
                Pair disciplines for faster compounding.
              </h2>
            </div>
            <p className="text-sm text-[#687383] max-w-md">
              Most partners combine two complementary services into a single coordinated sprint.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {GROWTH_STACKS.map((stack) => (
              <div
                key={stack.name}
                className="bg-white rounded-2xl border border-[rgba(16,21,29,0.12)] p-6 flex flex-col justify-between gap-5"
              >
                <div className="space-y-2.5">
                  <div className="text-xs font-semibold text-[#DC2626]">{stack.timeline}</div>
                  <h3 className="text-xl font-bold font-['Space_Grotesk'] text-[#10151D]">
                    {stack.name}
                  </h3>
                  <div className="text-xs font-semibold text-[#262C36]">{stack.combination}</div>
                  <p className="text-xs sm:text-sm text-[#687383] leading-relaxed">
                    {stack.idealFor}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenEnquiry(stack.packageTitle)}
                  className="inline-flex items-center justify-between w-full min-h-[44px] px-4 py-2.5 rounded-xl bg-[#F6F8FB] hover:bg-[#DC2626] text-[#10151D] hover:text-white text-xs font-bold border border-gray-200 hover:border-[#DC2626] transition-colors cursor-pointer"
                >
                  <span>Request This Stack</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* Interactive Growth Budget Estimator */}
        <section
          id="budget-simulator"
          className="scroll-mt-24 rounded-3xl bg-[#10151D] text-white p-5 sm:p-12 border border-white/10 shadow-2xl mb-12 sm:mb-16"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-10 items-center">
            <div className="lg:col-span-7 space-y-4 sm:space-y-5">
              <div className="inline-flex items-center gap-2 text-[#FCA5A5] text-xs font-bold tracking-[2px] uppercase">
                <Calculator className="w-4 h-4" />
                Growth Simulator
              </div>
              <h2 className="text-2xl sm:text-4xl font-bold font-['Space_Grotesk'] text-balance">
                Simulate your monthly{' '}
                <span className="text-[#F87171]">growth investment.</span>
              </h2>
              <p className="text-white/75 text-sm leading-relaxed max-w-xl">
                Adjust your intended monthly growth budget to estimate expected inbound lead
                velocity and reach across search, paid, and social channels.
              </p>

              {/* Slider Input */}
              <div className="pt-2 sm:pt-3 space-y-3">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1 text-sm font-semibold">
                  <label htmlFor="budget-range" className="text-white/80">
                    Monthly Investment Scale:
                  </label>
                  <span className="text-xl font-bold text-[#FCA5A5] font-['Space_Grotesk'] tabular-nums">
                    ₹{monthlyBudget.toLocaleString('en-IN')} / mo
                  </span>
                </div>
                <input
                  id="budget-range"
                  type="range"
                  min="25000"
                  max="300000"
                  step="5000"
                  value={monthlyBudget}
                  onChange={(e) => setMonthlyBudget(Number(e.target.value))}
                  className="w-full h-2.5 bg-white/20 rounded-lg appearance-none cursor-pointer accent-[#EF4444]"
                />
                <div className="flex justify-between gap-2 text-[11px] text-white/55 tabular-nums">
                  <span>
                    ₹25,000 <span className="hidden sm:inline">(Foundation)</span>
                  </span>
                  <span>
                    ₹1,50,000 <span className="hidden sm:inline">(Scale)</span>
                  </span>
                  <span>
                    ₹3,00,000+ <span className="hidden sm:inline">(Dominance)</span>
                  </span>
                </div>
              </div>
            </div>

            {/* Projected Outputs */}
            <div className="lg:col-span-5 bg-white/5 p-5 sm:p-7 rounded-2xl border border-white/10 space-y-5">
              <div className="text-xs font-bold uppercase tracking-wider text-[#FCA5A5]">
                Projected Model Outcomes
              </div>

              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                <div className="p-3.5 sm:p-4 rounded-xl bg-white/5 border border-white/10">
                  <div className="text-2xl sm:text-3xl font-extrabold font-['Space_Grotesk'] text-white tabular-nums">
                    ~{estimatedLeads}
                  </div>
                  <div className="text-xs text-white/70 mt-1">Est. monthly inbound leads</div>
                </div>

                <div className="p-3.5 sm:p-4 rounded-xl bg-white/5 border border-white/10">
                  <div className="text-2xl sm:text-3xl font-extrabold font-['Space_Grotesk'] text-white tabular-nums">
                    {estimatedReach}k+
                  </div>
                  <div className="text-xs text-white/70 mt-1">Targeted impressions</div>
                </div>
              </div>

              <p className="text-[11px] text-white/55 leading-relaxed">
                Projections reflect historical client baselines across search, paid, and social
                campaigns and compound over consecutive quarters.
              </p>

              <button
                type="button"
                onClick={() =>
                  onOpenEnquiry(`Custom Plan (₹${monthlyBudget.toLocaleString('en-IN')}/mo)`)
                }
                className="w-full min-h-[44px] px-5 py-3.5 rounded-xl font-bold text-white bg-[#DC2626] hover:bg-[#B91C1C] transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md shadow-[#DC2626]/25 text-xs sm:text-sm"
              >
                <span>Request Plan for ₹{monthlyBudget.toLocaleString('en-IN')}</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" />
              </button>
            </div>
          </div>
        </section>

        {/* Bottom Contact Help */}
        <div className="text-center">
          <p className="text-[#687383] text-sm mb-3">
            Not sure which service discipline to begin with?
          </p>
          <button
            type="button"
            onClick={() => onOpenEnquiry('Unsure / Need Strategy Guidance')}
            className="inline-flex items-center gap-2 text-sm font-bold text-[#DC2626] hover:underline cursor-pointer"
          >
            <span>Book a complimentary 20-minute growth diagnostic session</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
