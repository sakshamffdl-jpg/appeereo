import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Quote, Star, CheckCircle2, ArrowUpRight, ChevronDown } from 'lucide-react';
import { ALL_REVIEWS } from '../data/siteData.ts';

export const ReviewsSection: React.FC = () => {
  const [showAll, setShowAll] = useState(false);
  const visibleReviews = showAll ? ALL_REVIEWS : ALL_REVIEWS.slice(0, 3);

  return (
    <section
      id="reviews"
      className="py-10 sm:py-14 lg:py-16 bg-[#10151D] text-white relative overflow-hidden"
    >
      {/* Subtle ambient accent */}
      <div
        className="hidden sm:block absolute -top-28 right-0 w-80 h-80 bg-[#0870D5]/15 rounded-full blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="container mx-auto px-4 sm:px-5 max-w-[1180px] relative z-10">
        {/* Compact Executive Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-7 sm:mb-9">
          <div>
            <div className="inline-flex items-center gap-2 text-[#82C1FF] text-[11px] font-bold tracking-[2px] uppercase mb-2">
              <Quote className="w-3.5 h-3.5 text-[#82C1FF]" />
              Client Reviews
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-['Space_Grotesk'] leading-[1.1] tracking-tight text-white">
              Client reviews on <span className="text-[#80C4FF]">our execution.</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-3 py-1.5 rounded-xl">
              <div className="flex text-amber-400" aria-label="5 out of 5 stars">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                ))}
              </div>
              <div className="text-xs font-bold text-white tabular-nums">
                4.9/5 <span className="text-white/55 font-normal">(120+ reviews)</span>
              </div>
            </div>

            <Link
              to="/work"
              className="inline-flex items-center gap-1 text-xs font-bold text-[#82C1FF] hover:text-white transition-colors whitespace-nowrap"
            >
              <span>Case Studies</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Proportionate 3-Column Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
          {visibleReviews.map((review) => (
            <article
              key={review.id}
              className="rounded-xl bg-[#171F2B] border border-white/10 p-4 sm:p-5 flex flex-col justify-between hover:border-[#278CFF]/50 transition-all duration-200 space-y-3 group"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex text-amber-400 gap-0.5" aria-label={`${review.rating} stars`}>
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-3 h-3 fill-amber-400" />
                    ))}
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20 inline-flex items-center gap-1 shrink-0">
                    <CheckCircle2 className="w-2.5 h-2.5" />
                    Verified
                  </span>
                </div>

                <h3 className="text-sm sm:text-[15px] font-bold font-['Space_Grotesk'] text-white group-hover:text-[#82C1FF] transition-colors leading-snug">
                  "{review.reviewTitle}"
                </h3>

                <p className="text-xs text-white/75 leading-relaxed line-clamp-3">
                  "{review.reviewText}"
                </p>
              </div>

              <div className="pt-3 border-t border-white/10 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5 min-w-0">
                  <img
                    src={review.avatar}
                    alt={review.clientName}
                    className="w-8 h-8 rounded-full object-cover border border-white/20 shrink-0"
                    loading="lazy"
                  />
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-white leading-tight truncate">
                      {review.clientName}
                    </div>
                    <div className="text-[11px] text-white/60 truncate">
                      {review.companyName}
                    </div>
                  </div>
                </div>

                <span className="text-[10px] font-bold text-[#82C1FF] bg-[#0870D5]/20 px-2 py-0.5 rounded-md border border-[#0870D5]/30 tabular-nums shrink-0">
                  {review.outcomeMetric}
                </span>
              </div>
            </article>
          ))}
        </div>

        {/* Toggle More Reviews */}
        {ALL_REVIEWS.length > 3 && (
          <div className="mt-6 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="inline-flex items-center justify-center gap-1.5 min-h-[38px] px-4 py-1.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/15 text-xs font-semibold text-white/85 hover:text-white transition-all cursor-pointer whitespace-nowrap"
            >
              <span>{showAll ? 'Show Fewer Reviews' : `View All ${ALL_REVIEWS.length} Reviews`}</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform ${showAll ? 'rotate-180' : ''}`}
              />
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
