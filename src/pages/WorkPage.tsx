import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  Sparkles,
  Quote,
  CheckCircle2,
  TrendingUp,
  Layers,
  ArrowRight,
  Star,
} from 'lucide-react';
import { ALL_PORTFOLIO, ALL_REVIEWS } from '../data/siteData.ts';

interface WorkPageProps {
  onOpenEnquiry: (serviceName?: string) => void;
}

export const WorkPage: React.FC<WorkPageProps> = ({ onOpenEnquiry }) => {
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const filtered =
    activeCategory === 'all'
      ? ALL_PORTFOLIO
      : ALL_PORTFOLIO.filter((p) => p.category === activeCategory);

  return (
    <div className="pt-20 sm:pt-24 pb-16 sm:pb-24 bg-[#10151D] text-white">
      {/* Top Breadcrumb */}
      <div className="container mx-auto px-4 sm:px-5 max-w-[1180px] pt-4 sm:pt-6 mb-5 sm:mb-8">
        <div className="flex items-center gap-2 text-xs font-semibold text-white/60">
          <Link to="/" className="hover:text-[#6AB4FF] transition-colors">
            Home
          </Link>
          <span>/</span>
          <span className="text-white">Our Work & Case Studies</span>
        </div>
      </div>

      {/* Header */}
      <section className="container mx-auto px-4 sm:px-5 max-w-3xl mb-10 sm:mb-16 text-center">
        <div className="inline-flex items-center gap-2 text-[#82C1FF] text-xs font-bold tracking-[2px] uppercase mb-3 sm:mb-4">
          <span className="w-4 h-[2px] bg-current inline-block" />
          Proven Outcomes
        </div>
        <h1 className="text-3xl sm:text-6xl font-bold font-['Space_Grotesk'] leading-[1.06] tracking-tight">
          Where Big Ideas Meet <br className="hidden sm:inline" />
          <span className="text-[#6AB4FF]">Measurable Scale.</span>
        </h1>
        <p className="text-white/70 text-sm sm:text-lg mt-4 sm:mt-5 leading-relaxed">
          Explore in-depth case studies of how we combine brand positioning, search dominance, paid
          acquisition, and high-speed web engineering to drive compounding client returns.
        </p>

        {/* Sample Concept & Demonstration Disclosure Notice */}
        <div className="mt-5 sm:mt-6 mx-auto max-w-2xl px-3.5 sm:px-4 py-3 rounded-2xl bg-white/5 border border-white/10 text-xs text-white/70 flex items-start sm:items-center justify-center gap-2 text-left sm:text-center">
          <Sparkles className="w-4 h-4 text-[#82C1FF] shrink-0 mt-0.5 sm:mt-0" />
          <span>
            <strong>Agency Portfolio Showcase:</strong> All featured projects represent sample demonstration concepts and creative design frameworks developed by Appeereo Marketing.
          </span>
        </div>

        {/* Filter Tabs (Horizontally scrollable on mobile) */}
        <div className="flex items-center overflow-x-auto no-scrollbar scroll-smooth gap-2 pt-6 sm:pt-8 -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap sm:justify-center">
          <button
            type="button"
            onClick={() => setActiveCategory('all')}
            className={`shrink-0 whitespace-nowrap min-h-[44px] px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer flex items-center justify-center ${
              activeCategory === 'all'
                ? 'bg-[#0870D5] text-white shadow-md shadow-[#0870D5]/20'
                : 'bg-white/10 text-white/70 hover:bg-white/20 hover:text-white'
            }`}
          >
            All Projects ({ALL_PORTFOLIO.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveCategory('branding')}
            className={`shrink-0 whitespace-nowrap min-h-[44px] px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer flex items-center justify-center ${
              activeCategory === 'branding'
                ? 'bg-[#0870D5] text-white shadow-md shadow-[#0870D5]/20'
                : 'bg-white/10 text-white/70 hover:bg-white/20 hover:text-white'
            }`}
          >
            Branding & Design
          </button>
          <button
            type="button"
            onClick={() => setActiveCategory('growth')}
            className={`shrink-0 whitespace-nowrap min-h-[44px] px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer flex items-center justify-center ${
              activeCategory === 'growth'
                ? 'bg-[#0870D5] text-white shadow-md shadow-[#0870D5]/20'
                : 'bg-white/10 text-white/70 hover:bg-white/20 hover:text-white'
            }`}
          >
            Campaigns & Social
          </button>
          <button
            type="button"
            onClick={() => setActiveCategory('web')}
            className={`shrink-0 whitespace-nowrap min-h-[44px] px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer flex items-center justify-center ${
              activeCategory === 'web'
                ? 'bg-[#0870D5] text-white shadow-md shadow-[#0870D5]/20'
                : 'bg-white/10 text-white/70 hover:bg-white/20 hover:text-white'
            }`}
          >
            Website & Tech
          </button>
        </div>
      </section>

      {/* Deep Case Studies Grid */}
      <section className="container mx-auto px-4 sm:px-5 max-w-[1180px] space-y-8 sm:space-y-16 mb-14 sm:mb-20">
        {filtered.map((project, idx) => (
          <article
            key={project.id}
            className="rounded-3xl bg-[#171F2B] border border-white/15 overflow-hidden shadow-2xl p-4 sm:p-10 lg:p-12"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center">
              {/* Left Column: Visual Asset & Metric Badge */}
              <div className="lg:col-span-6 space-y-4 sm:space-y-5">
                <div className="relative rounded-2xl overflow-hidden h-[240px] sm:h-[380px] border border-white/20 shadow-xl group">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

                  {/* Client & Demonstration Tags */}
                  <div className="absolute top-3 left-3 right-3 sm:top-4 sm:left-4 sm:right-auto flex flex-wrap gap-1.5 sm:gap-2">
                    <span className="px-2.5 sm:px-3 py-1 rounded-md text-[10px] sm:text-[11px] font-bold uppercase tracking-wider bg-black/70 text-white backdrop-blur-md border border-white/15">
                      {project.client}
                    </span>
                    <span className="px-2.5 sm:px-3 py-1 rounded-md text-[10px] sm:text-[11px] font-bold bg-[#0870D5]/80 text-white backdrop-blur-md border border-white/20">
                      Sample Concept
                    </span>
                    <span className="px-2.5 sm:px-3 py-1 rounded-md text-[10px] sm:text-[11px] font-semibold bg-white/10 text-white/90 backdrop-blur-md">
                      {project.industry}
                    </span>
                  </div>

                  {/* Impact Metric Floating Badge */}
                  <div className="absolute bottom-3 left-3 right-3 sm:bottom-5 sm:left-5 sm:right-5 p-3 sm:p-4 rounded-xl bg-[#0870D5]/90 backdrop-blur-md border border-white/20 flex items-center justify-between gap-2">
                    <div>
                      <div className="text-[11px] sm:text-xs text-white/80 font-medium">Quantified Lift</div>
                      <div className="text-2xl sm:text-3xl font-black font-['Space_Grotesk'] text-white tabular-nums">
                        {project.metric}
                      </div>
                    </div>
                    <span className="text-[11px] sm:text-xs font-bold text-white max-w-[150px] text-right">
                      {project.metricLabel}
                    </span>
                  </div>
                </div>

                {/* Secondary Gallery Inset */}
                <div className="grid grid-cols-2 gap-3">
                  {project.gallery.map((gImg, gIdx) => (
                    <div key={gIdx} className="rounded-xl overflow-hidden h-24 border border-white/10">
                      <img
                        src={gImg}
                        alt={`${project.title} asset preview`}
                        className="w-full h-full object-cover hover:scale-105 transition-transform"
                        loading="lazy"
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Column: Case Narrative, Problem, Solution, Results */}
              <div className="lg:col-span-6 space-y-6">
                <div>
                  <h2 className="text-3xl sm:text-4xl font-bold font-['Space_Grotesk'] text-white">
                    {project.title}
                  </h2>
                  <p className="text-base text-[#82C1FF] font-medium mt-1">{project.tagline}</p>
                </div>

                {/* Problem Statement */}
                <div className="space-y-1.5 p-4 rounded-xl bg-white/5 border border-white/10">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-amber-400">
                    The Challenge
                  </span>
                  <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
                    {project.challenge}
                  </p>
                </div>

                {/* The Solution */}
                <div className="space-y-1.5 p-4 rounded-xl bg-white/5 border border-white/10">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#6AB4FF]">
                    The Appeereo Intervention
                  </span>
                  <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
                    {project.solution}
                  </p>
                </div>

                {/* Measurable Results */}
                <div className="space-y-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-400">
                    Verified Outcomes
                  </span>
                  <div className="space-y-1.5">
                    {project.results.map((res, rIdx) => (
                      <div key={rIdx} className="flex items-start gap-2.5 text-xs text-white/85">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{res}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Client Quote */}
                {project.clientQuote && (
                  <div className="p-4 rounded-xl bg-white/5 border-l-2 border-[#0870D5] text-xs italic text-white/80 space-y-2">
                    <p>"{project.clientQuote.text}"</p>
                    <div className="text-[11px] font-bold not-italic text-white">
                      — {project.clientQuote.author}, <span className="text-[#82C1FF] font-normal">{project.clientQuote.role}</span>
                    </div>
                  </div>
                )}

                {/* CTA Action */}
                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                  <button
                    type="button"
                    onClick={() => onOpenEnquiry(`Case Study: ${project.title}`)}
                    className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full font-bold text-xs sm:text-sm text-white bg-[#0870D5] hover:bg-[#005FBD] transition-all cursor-pointer shadow-md shadow-[#0870D5]/25"
                  >
                    <span>Discuss Similar Strategy</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                  <span className="text-[11px] text-white/50 text-center sm:text-right">Full attribution audited</span>
                </div>
              </div>
            </div>
          </article>
        ))}
      </section>

      {/* Verified Company Reviews Section */}
      <section className="container mx-auto px-4 sm:px-5 max-w-[1180px] mb-14 sm:mb-20">
        <div className="rounded-3xl bg-[#171F2B] border border-white/15 p-4 sm:p-12 shadow-2xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 sm:gap-6 mb-8 sm:mb-12">
            <div>
              <div className="inline-flex items-center gap-2 text-[#82C1FF] text-xs font-bold tracking-[2px] uppercase mb-3">
                <Quote className="w-4 h-4 text-[#82C1FF]" />
                Client Testimonials & Feedback
              </div>
              <h3 className="text-2xl sm:text-5xl font-bold font-['Space_Grotesk'] text-white">
                Client Reviews On <span className="text-[#80C4FF]">Our Execution.</span>
              </h3>
              <p className="text-white/70 text-sm mt-2 max-w-xl">
                Unfiltered feedback from founders, chief commercial officers, and marketing directors
                who trust Appeereo with their commercial growth.
              </p>
            </div>

            <div className="flex items-center gap-3 bg-white/5 border border-white/10 px-4 py-2.5 rounded-2xl shrink-0 self-start sm:self-auto">
              <div className="flex text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400" />
                ))}
              </div>
              <div className="text-xs font-bold text-white">
                4.9 / 5.0 Rating <span className="text-white/50 font-normal">(120+ verified reviews)</span>
              </div>
            </div>
          </div>

          {/* 6-Review Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {ALL_REVIEWS.map((review) => (
              <div
                key={review.id}
                className="rounded-2xl bg-white/5 border border-white/10 p-5 sm:p-6 flex flex-col justify-between hover:border-[#278CFF]/50 transition-all space-y-4 group"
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
                      Verified
                    </span>
                  </div>

                  <h4 className="text-base font-bold font-['Space_Grotesk'] text-white group-hover:text-[#82C1FF] transition-colors leading-snug">
                    "{review.reviewTitle}"
                  </h4>

                  <p className="text-xs sm:text-sm text-white/75 leading-relaxed italic">
                    "{review.reviewText}"
                  </p>
                </div>

                <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-3 min-w-0">
                    <img
                      src={review.avatar}
                      alt={review.clientName}
                      className="w-10 h-10 rounded-full object-cover border border-white/20 shrink-0"
                    />
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-white leading-tight truncate">
                        {review.clientName}
                      </div>
                      <div className="text-[11px] text-white/60 truncate">
                        {review.clientRole}, <span className="text-[#82C1FF]">{review.companyName}</span>
                      </div>
                    </div>
                  </div>

                  <span className="text-[10px] font-bold text-[#82C1FF] bg-[#0870D5]/20 px-2 py-1 rounded-md border border-[#0870D5]/30 shrink-0">
                    {review.outcomeMetric}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Private Deck CTA */}
      <section className="container mx-auto px-4 sm:px-5 max-w-[1180px]">
        <div className="rounded-3xl bg-gradient-to-r from-[#0870D5] to-[#0A4B8F] text-white p-5 sm:p-12 text-center space-y-5 shadow-2xl">
          <h3 className="text-2xl sm:text-4xl font-bold font-['Space_Grotesk']">
            Need An Industry-Specific Confidential Deck?
          </h3>
          <p className="text-white/85 text-xs sm:text-sm max-w-xl mx-auto leading-relaxed">
            We maintain detailed private teardowns across FinTech, E-Commerce, B2B SaaS, and Luxury
            Goods. Reach out for a tailored sector brief.
          </p>
          <button
            type="button"
            onClick={() => onOpenEnquiry('Confidential Sector Deck Request')}
            className="w-full sm:w-auto inline-flex items-center justify-center px-7 py-3 rounded-xl font-bold text-[#10151D] bg-white hover:bg-gray-100 transition-all shadow-md cursor-pointer text-sm active:scale-[0.99]"
          >
            Request Private Case Deck ↗
          </button>
        </div>
      </section>
    </div>
  );
};
