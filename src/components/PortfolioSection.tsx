import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Sparkles, ArrowRight, Star, Quote, CheckCircle2 } from 'lucide-react';
import { ALL_PORTFOLIO, ALL_REVIEWS } from '../data/siteData.ts';

interface PortfolioSectionProps {
  onOpenEnquiry: () => void;
}

export const PortfolioSection: React.FC<PortfolioSectionProps> = ({ onOpenEnquiry }) => {
  const [activeFilter, setActiveFilter] = useState<string>('all');

  const filteredProjects =
    activeFilter === 'all'
      ? ALL_PORTFOLIO
      : ALL_PORTFOLIO.filter((p) => p.category === activeFilter);

  return (
    <section id="work" className="py-24 bg-[#151A22] text-white relative overflow-hidden">
      <div className="container mx-auto px-5 max-w-[1180px]">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2.5 text-[#83C4FF] text-xs font-bold tracking-[2px] uppercase mb-3">
              <span className="w-6 h-[2px] bg-current inline-block" />
              A little inspiration
            </div>
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-bold font-['Space_Grotesk'] leading-[1.08] tracking-tight max-w-2xl">
              Big energy. <br className="hidden sm:inline" />
              <span className="text-[#80C4FF]">Bigger possibilities.</span>
            </h2>
          </div>
          <div className="space-y-3 max-w-sm">
            <p className="text-white/65 text-sm sm:text-base leading-relaxed">
              Your next breakthrough story could start here. Explore how we engineer attention and
              sustainable commercial advantage.
            </p>
            <Link
              to="/work"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#82C1FF] hover:underline"
            >
              <span>View Full Case Studies Page</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Filter Pills (Horizontally scrollable on mobile) */}
        <div className="flex items-center overflow-x-auto no-scrollbar scroll-smooth gap-2 mb-10 pb-2 -mx-5 px-5 sm:mx-0 sm:px-0 sm:flex-wrap border-b border-white/10">
          <button
            type="button"
            onClick={() => setActiveFilter('all')}
            className={`shrink-0 whitespace-nowrap min-h-[44px] px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer flex items-center justify-center ${
              activeFilter === 'all'
                ? 'bg-[#0870D5] text-white shadow-md shadow-[#0870D5]/20'
                : 'bg-white/5 text-white/70 hover:bg-white/10 hover:text-white'
            }`}
          >
            All Work ({ALL_PORTFOLIO.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveFilter('branding')}
            className={`shrink-0 whitespace-nowrap min-h-[44px] px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer flex items-center justify-center ${
              activeFilter === 'branding'
                ? 'bg-[#0870D5] text-white shadow-md shadow-[#0870D5]/20'
                : 'bg-white/5 text-white/70 hover:bg-white/10 hover:text-white'
            }`}
          >
            Brand Identity
          </button>
          <button
            type="button"
            onClick={() => setActiveFilter('growth')}
            className={`shrink-0 whitespace-nowrap min-h-[44px] px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer flex items-center justify-center ${
              activeFilter === 'growth'
                ? 'bg-[#0870D5] text-white shadow-md shadow-[#0870D5]/20'
                : 'bg-white/5 text-white/70 hover:bg-white/10 hover:text-white'
            }`}
          >
            Performance Growth
          </button>
          <button
            type="button"
            onClick={() => setActiveFilter('web')}
            className={`shrink-0 whitespace-nowrap min-h-[44px] px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer flex items-center justify-center ${
              activeFilter === 'web'
                ? 'bg-[#0870D5] text-white shadow-md shadow-[#0870D5]/20'
                : 'bg-white/5 text-white/70 hover:bg-white/10 hover:text-white'
            }`}
          >
            Web & Tech
          </button>
        </div>

        {/* 2-Column Responsive Portfolio Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="group relative rounded-3xl overflow-hidden border border-white/15 bg-gradient-to-br from-[#1C2430] to-[#12161E] hover:border-[#278CFF]/50 transition-all duration-300 flex flex-col justify-between"
            >
              {/* Project Image Banner */}
              <div className="relative h-64 sm:h-72 w-full overflow-hidden bg-slate-900">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-85"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1C2430] via-black/30 to-transparent" />

                {/* Client / Category Tag */}
                <div className="absolute top-4 left-4 flex items-center gap-2">
                  <span className="px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-black/60 text-white backdrop-blur-md border border-white/15">
                    {project.client}
                  </span>
                  <span className="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#0870D5]/80 text-white backdrop-blur-md border border-white/20">
                    Sample Concept
                  </span>
                </div>

                {/* Key Metric Badge */}
                <div className="absolute top-4 right-4 text-right bg-[#0870D5]/90 backdrop-blur-md px-3.5 py-1.5 rounded-xl border border-white/20 shadow-lg">
                  <div className="text-lg font-black font-['Space_Grotesk'] text-white leading-none">
                    {project.metric}
                  </div>
                  <div className="text-[10px] text-white/80 font-medium">
                    {project.metricLabel}
                  </div>
                </div>

                {/* Abstract geometric accents */}
                <div className="absolute -bottom-6 right-6 opacity-30 pointer-events-none group-hover:opacity-60 transition-opacity">
                  <div className="w-16 h-20 rounded-xl border border-white/40 rotate-12 bg-white/10" />
                </div>
              </div>

              {/* Card Body */}
              <div className="p-5 sm:p-7 space-y-4">
                <div>
                  <h3 className="text-xl sm:text-3xl font-bold font-['Space_Grotesk'] text-white group-hover:text-[#6AB4FF] transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-[#80C4FF] text-xs sm:text-sm font-medium mt-1">
                    {project.tagline}
                  </p>
                </div>

                {/* Deliverables tags */}
                <div className="flex flex-wrap gap-2 pt-1">
                  {project.deliverables.map((item, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 rounded-md text-xs font-medium bg-white/10 text-white/80 border border-white/5"
                    >
                      {item}
                    </span>
                  ))}
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                  <Link
                    to="/work"
                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#82C1FF] hover:text-white transition-colors"
                  >
                    <span>Read In-Depth Case Study</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>

                  <button
                    type="button"
                    onClick={onOpenEnquiry}
                    className="text-xs text-white/60 hover:text-white cursor-pointer py-1"
                  >
                    Quick Enquiry ↗
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Company Client Reviews Subsection */}
        <div className="mt-20 pt-16 border-t border-white/10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <div className="inline-flex items-center gap-2.5 text-[#82C1FF] text-xs font-bold tracking-[2px] uppercase mb-3">
                <span className="w-6 h-[2px] bg-current inline-block" />
                Verified Company Reviews
              </div>
              <h3 className="text-2xl sm:text-4xl font-bold font-['Space_Grotesk'] text-white">
                What Leaders Say About <span className="text-[#80C4FF]">Our Execution.</span>
              </h3>
            </div>
            <div className="flex items-center gap-3 bg-white/5 border border-white/10 px-4 py-2.5 rounded-2xl shrink-0 self-start sm:self-auto">
              <div className="flex text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400" />
                ))}
              </div>
              <div className="text-xs font-bold text-white">
                4.9 / 5.0 <span className="text-white/50 font-normal">(120+ client reviews)</span>
              </div>
            </div>
          </div>

          {/* 3-Column Review Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
            {ALL_REVIEWS.slice(0, 3).map((review) => (
              <div
                key={review.id}
                className="rounded-2xl bg-white/5 border border-white/10 p-5 sm:p-6 flex flex-col justify-between hover:border-[#278CFF]/40 transition-all space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex text-amber-400 gap-0.5">
                      {[...Array(review.rating)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                      ))}
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded-full border border-emerald-500/20 flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3" />
                      Verified Client
                    </span>
                  </div>

                  <h4 className="text-base font-bold font-['Space_Grotesk'] text-white leading-snug">
                    "{review.reviewTitle}"
                  </h4>

                  <p className="text-xs sm:text-sm text-white/75 leading-relaxed italic">
                    "{review.reviewText}"
                  </p>
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <img
                      src={review.avatar}
                      alt={review.clientName}
                      className="w-10 h-10 rounded-full object-cover border border-white/20 shrink-0"
                    />
                    <div>
                      <div className="text-xs font-bold text-white leading-tight">
                        {review.clientName}
                      </div>
                      <div className="text-[11px] text-white/60">
                        {review.clientRole}, <span className="text-[#82C1FF]">{review.companyName}</span>
                      </div>
                    </div>
                  </div>

                  <span className="text-[10px] font-bold text-[#82C1FF] bg-[#0870D5]/20 px-2 py-1 rounded-md border border-[#0870D5]/30">
                    {review.outcomeMetric}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Portfolio CTA */}
        <div className="mt-14 text-center">
          <p className="text-white/70 text-xs sm:text-sm mb-4">
            Want to see industry-specific case studies & full reviews for your sector?
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
            <Link
              to="/work"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[44px] px-8 py-3.5 rounded-full font-bold text-white bg-white/10 hover:bg-white/20 transition-all text-xs sm:text-sm border border-white/20 active:scale-[0.99]"
            >
              <span>Explore All Case Studies & Reviews</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <button
              type="button"
              onClick={onOpenEnquiry}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[44px] px-8 py-3.5 rounded-full font-bold text-white bg-[#0870D5] hover:bg-[#005FBD] transition-all shadow-xl shadow-[#0870D5]/25 cursor-pointer text-xs sm:text-sm active:scale-[0.99]"
            >
              Request Private Deck ↗
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
