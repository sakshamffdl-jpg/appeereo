import React, { useState, useEffect } from 'react';
import { Quote, Star, ChevronLeft, ChevronRight, User, Info } from 'lucide-react';
import { PLACEHOLDER_REVIEWS } from '../../data/siteData.ts';

export const LandingReviewsSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const total = PLACEHOLDER_REVIEWS.length;

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [isPaused, total]);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % total);
  };

  // Show 3 cards on desktop starting from activeIndex, 1 on mobile
  const getVisibleSlides = () => {
    const slides = [];
    for (let i = 0; i < 3; i++) {
      slides.push(PLACEHOLDER_REVIEWS[(activeIndex + i) % total]);
    }
    return slides;
  };

  const visibleSlides = getVisibleSlides();

  return (
    <section
      id="reviews"
      className="py-14 sm:py-20 bg-[#10151D] text-white relative overflow-hidden scroll-mt-20"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Subtle ambient accent */}
      <div
        className="hidden sm:block absolute -top-28 right-0 w-80 h-80 bg-[#0870D5]/15 rounded-full blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="container mx-auto px-4 sm:px-6 max-w-[1180px] relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 sm:mb-10">
          <div>
            <div className="inline-flex items-center gap-2 text-[#82C1FF] text-xs font-bold tracking-[2px] uppercase mb-2.5">
              <Quote className="w-3.5 h-3.5 text-[#82C1FF]" />
              Reviews &amp; Testimonials
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-['Space_Grotesk'] leading-[1.08] tracking-tight text-white">
              What clients say about <span className="text-[#80C4FF]">working with us.</span>
            </h2>
          </div>

          {/* Slider Navigation Controls */}
          <div className="flex items-center gap-3 shrink-0">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-amber-300 bg-amber-500/10 border border-amber-400/25 px-3 py-1.5 rounded-full">
              <Info className="w-3.5 h-3.5 shrink-0" />
              <span>Editable Placeholder Reviews</span>
            </span>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                className="w-10 h-10 rounded-full bg-white/5 hover:bg-[#0870D5] border border-white/15 flex items-center justify-center text-white transition-colors cursor-pointer"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                className="w-10 h-10 rounded-full bg-white/5 hover:bg-[#0870D5] border border-white/15 flex items-center justify-center text-white transition-colors cursor-pointer"
                aria-label="Next testimonial"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Modern Testimonial Carousel Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
          {visibleSlides.map((review, idx) => (
            <article
              key={`${review.id}-${activeIndex}-${idx}`}
              className={`rounded-2xl bg-[#171F2B] border border-white/10 p-5 sm:p-6 flex flex-col justify-between hover:border-[#278CFF]/50 transition-all duration-300 space-y-4 ${
                idx > 0 ? 'hidden md:flex' : 'flex'
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex text-amber-400 gap-0.5" aria-label={`${review.rating} out of 5 stars`}>
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                    ))}
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-amber-300 bg-amber-500/10 px-2.5 py-0.5 rounded-full border border-amber-400/20">
                    Placeholder
                  </span>
                </div>

                <p className="text-sm text-white/80 leading-relaxed">
                  "{review.reviewText}"
                </p>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className="w-10 h-10 rounded-full bg-[#0870D5]/25 border border-[#82C1FF]/30 flex items-center justify-center text-xs font-bold text-[#82C1FF] shrink-0"
                    aria-hidden="true"
                  >
                    {review.initials || <User className="w-4 h-4" />}
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs sm:text-sm font-bold text-white leading-tight truncate">
                      {review.customerName}
                    </div>
                    <div className="text-[11px] text-white/60 truncate">
                      {review.roleAndCompany}
                    </div>
                  </div>
                </div>

                <span className="text-[10px] font-semibold text-[#82C1FF] bg-[#0870D5]/20 px-2.5 py-1 rounded-md border border-[#0870D5]/30 shrink-0">
                  {review.serviceTag}
                </span>
              </div>
            </article>
          ))}
        </div>

        {/* Slide Indicator Dots & Editable Note */}
        <div className="mt-7 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/55">
            Sample review cards shown as placeholders — easily replace in{' '}
            <code className="text-[#82C1FF]">src/data/siteData.ts</code> once verified client reviews are added.
          </p>

          <div className="flex items-center gap-2" role="tablist" aria-label="Testimonial slides">
            {PLACEHOLDER_REVIEWS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  activeIndex === idx ? 'w-7 bg-[#278CFF]' : 'w-2 bg-white/25 hover:bg-white/45'
                }`}
                aria-label={`Show testimonial ${idx + 1}`}
                aria-selected={activeIndex === idx}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
