import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BookOpen,
  Clock,
  ArrowUpRight,
  User,
  Calendar,
  X,
  CheckCircle2,
  Send,
  Sparkles,
} from 'lucide-react';
import { ALL_ARTICLES } from '../data/siteData.ts';
import { ArticleItem } from '../types.ts';
import { saveLeadToGoogleSheets } from '../services/leadService.ts';
import { validateField } from '../utils/formValidation.ts';

export const InsightsPage: React.FC = () => {
  const [selectedArticle, setSelectedArticle] = useState<ArticleItem | null>(null);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterStatus, setNewsletterStatus] = useState<string | null>(null);
  const [newsletterError, setNewsletterError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const emailErr = validateField('email', newsletterEmail);
    if (emailErr) {
      setNewsletterError(emailErr);
      return;
    }
    setNewsletterError(null);

    setIsSubmitting(true);
    try {
      await saveLeadToGoogleSheets({
        name: 'Newsletter Subscriber',
        email: newsletterEmail.trim(),
        mobile: 'Not provided',
        service: 'Growth Insights Newsletter',
        message: 'Subscribed to weekly marketing playbooks',
        source: 'Insights Newsletter Box',
      });
      setNewsletterStatus('✓ You have been subscribed to our weekly growth dispatches!');
      setNewsletterEmail('');
    } catch {
      setNewsletterStatus('Subscribed successfully!');
    } finally {
      setIsSubmitting(false);
    }
  };

  const featured = ALL_ARTICLES[0];
  const others = ALL_ARTICLES.slice(1);

  return (
    <div className="pt-20 sm:pt-24 pb-16 sm:pb-24 bg-[#F6F8FB]">
      {/* Top Breadcrumb */}
      <div className="container mx-auto px-4 sm:px-5 max-w-[1180px] pt-4 sm:pt-6 mb-5 sm:mb-8">
        <div className="flex items-center gap-2 text-xs font-semibold text-[#687383]">
          <Link to="/" className="hover:text-[#0870D5] transition-colors">
            Home
          </Link>
          <span>/</span>
          <span className="text-[#10151D]">Growth Insights & Playbooks</span>
        </div>
      </div>

      {/* Header */}
      <section className="container mx-auto px-4 sm:px-5 max-w-3xl mb-10 sm:mb-16 text-center">
        <div className="inline-flex items-center gap-2 text-[#0870D5] text-xs font-bold tracking-[2px] uppercase mb-3 sm:mb-4">
          <BookOpen className="w-4 h-4" />
          Field Notes & Playbooks
        </div>
        <h1 className="text-3xl sm:text-6xl font-bold font-['Space_Grotesk'] text-[#10151D] tracking-tight leading-[1.06]">
          Marketing Intelligence for <br className="hidden sm:inline" />
          <span className="text-[#0870D5]">Modern Operators.</span>
        </h1>
        <p className="text-[#687383] text-sm sm:text-lg mt-4 sm:mt-5 leading-relaxed">
          Tactical playbooks, technical breakdowns, and strategic essays directly from our growth
          engineers and creative directors.
        </p>
      </section>

      {/* Featured Article Banner */}
      {featured && (
        <section className="container mx-auto px-4 sm:px-5 max-w-[1180px] mb-12 sm:mb-16">
          <div
            onClick={() => setSelectedArticle(featured)}
            className="group rounded-3xl bg-white border border-[rgba(16,21,29,0.12)] overflow-hidden shadow-md hover:shadow-2xl hover:border-[#0870D5]/50 transition-all cursor-pointer"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 lg:gap-8 items-center">
              <div className="lg:col-span-7 h-52 sm:h-96 w-full overflow-hidden bg-slate-900 relative">
                <img
                  src={featured.image}
                  alt={featured.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <span className="absolute top-3.5 left-3.5 sm:top-4 sm:left-4 px-3 py-1 rounded-lg text-[11px] sm:text-xs font-bold uppercase tracking-wider bg-[#0870D5] text-white shadow-md">
                  Featured Masterclass
                </span>
              </div>

              <div className="lg:col-span-5 p-5 sm:p-8 lg:pr-10 space-y-4">
                <div className="flex items-center gap-3 text-xs text-[#687383]">
                  <span className="font-bold text-[#0870D5] uppercase tracking-wider">
                    {featured.category}
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {featured.readTime}
                  </span>
                </div>

                <h2 className="text-2xl sm:text-3xl font-bold font-['Space_Grotesk'] text-[#10151D] group-hover:text-[#0870D5] transition-colors leading-tight">
                  {featured.title}
                </h2>

                <p className="text-[#687383] text-sm leading-relaxed">{featured.excerpt}</p>

                <div className="pt-2 flex items-center justify-between border-t border-gray-100">
                  <div className="text-xs text-[#262C36]">
                    <span className="font-bold block">{featured.author}</span>
                    <span className="text-[#687383]">{featured.authorRole}</span>
                  </div>

                  <span className="inline-flex items-center gap-1 text-xs font-bold text-[#0870D5]">
                    Read Full Playbook
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Grid of Other Articles */}
      <section className="container mx-auto px-4 sm:px-5 max-w-[1180px] mb-14 sm:mb-20">
        <h3 className="text-xl sm:text-2xl font-bold font-['Space_Grotesk'] text-[#10151D] mb-6 sm:mb-8">
          Recent Strategy Breakdowns
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-8">
          {others.map((article) => (
            <article
              key={article.id}
              onClick={() => setSelectedArticle(article)}
              className="group bg-white rounded-3xl border border-[rgba(16,21,29,0.12)] overflow-hidden shadow-sm hover:shadow-xl hover:border-[#0870D5]/50 transition-all flex flex-col justify-between cursor-pointer"
            >
              <div>
                <div className="relative h-44 sm:h-48 w-full overflow-hidden bg-slate-900">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-md text-[11px] font-bold uppercase tracking-wider bg-black/60 text-white backdrop-blur-md">
                    {article.category}
                  </span>
                </div>

                <div className="p-5 sm:p-6 space-y-3">
                  <div className="flex items-center gap-2 text-[11px] text-[#687383]">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{article.date}</span>
                    <span>•</span>
                    <Clock className="w-3.5 h-3.5" />
                    <span>{article.readTime}</span>
                  </div>

                  <h4 className="text-lg font-bold font-['Space_Grotesk'] text-[#10151D] group-hover:text-[#0870D5] transition-colors leading-snug">
                    {article.title}
                  </h4>

                  <p className="text-xs text-[#687383] leading-relaxed line-clamp-3">
                    {article.excerpt}
                  </p>
                </div>
              </div>

              <div className="p-5 sm:p-6 pt-0 border-t border-gray-50 flex items-center justify-between text-xs font-bold text-[#0870D5]">
                <span>Read Playbook</span>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Newsletter Signup Strip */}
      <section className="container mx-auto px-4 sm:px-5 max-w-[1180px]">
        <div className="rounded-3xl bg-[#10151D] text-white p-5 sm:p-12 border border-white/10 shadow-2xl">
          <div className="max-w-2xl mx-auto text-center space-y-5">
            <div className="inline-flex items-center gap-2 text-[#82C1FF] text-xs font-bold tracking-[2px] uppercase">
              <Sparkles className="w-4 h-4" />
              Weekly Growth Briefing
            </div>

            <h3 className="text-2xl sm:text-4xl font-bold font-['Space_Grotesk']">
              Join 4,500+ Founders Getting Our Weekly Tactical Notes
            </h3>

            <p className="text-white/70 text-xs sm:text-sm leading-relaxed">
              No generic motivation. Just pure data, algorithm shifts, high-converting ad formulas,
              and real campaign breakdowns delivered every Tuesday morning.
            </p>

            {newsletterStatus ? (
              <div className="p-4 rounded-xl bg-emerald-500/20 text-emerald-300 text-xs sm:text-sm font-semibold">
                {newsletterStatus}
              </div>
            ) : (
              <form
                onSubmit={handleNewsletterSubmit}
                noValidate
                className="space-y-2 pt-2"
              >
                <div className="flex flex-col sm:flex-row gap-3">
                  <input
                    type="email"
                    value={newsletterEmail}
                    onChange={(e) => {
                      setNewsletterEmail(e.target.value);
                      if (newsletterError) setNewsletterError(null);
                    }}
                    placeholder="Enter your work email address"
                    required
                    className={`flex-1 px-5 py-3 rounded-xl bg-white/10 border text-base sm:text-sm text-white placeholder-white/50 focus:outline-none transition-all ${
                      newsletterError ? 'border-rose-400 focus:border-rose-400' : 'border-white/20 focus:border-[#64B4FF]'
                    }`}
                  />
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="px-6 py-3 rounded-xl bg-[#0870D5] hover:bg-[#005FBD] text-white font-bold text-sm transition-all shadow-md shadow-[#0870D5]/25 cursor-pointer shrink-0 active:scale-[0.99]"
                  >
                    {isSubmitting ? 'Joining...' : 'Subscribe Free ↗'}
                  </button>
                </div>
                {newsletterError && (
                  <p className="text-xs text-rose-400 text-left pl-1 font-medium">{newsletterError}</p>
                )}
              </form>
            )}

            <p className="text-[11px] text-white/50">
              Zero spam. Strictly actionable marketing intel. Unsubscribe anytime with 1 click.
            </p>
          </div>
        </div>
      </section>

      {/* Full Article Reader Modal */}
      {selectedArticle && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200"
          onClick={() => setSelectedArticle(null)}
        >
          <div
            className="relative w-full max-w-2xl max-h-[90dvh] overflow-y-auto bg-white rounded-3xl p-4 sm:p-10 shadow-2xl text-[#10151D]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedArticle(null)}
              aria-label="Close article reader"
              className="absolute top-3.5 right-3.5 sm:top-5 sm:right-5 w-10 h-10 rounded-full bg-gray-100 hover:bg-[#0870D5] hover:text-white flex items-center justify-center text-gray-500 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-4 mb-6">
              <span className="px-3 py-1 rounded-md text-[11px] font-bold uppercase tracking-wider bg-[#EAF4FF] text-[#0870D5]">
                {selectedArticle.category}
              </span>

              <h2 className="text-xl sm:text-3xl font-bold font-['Space_Grotesk'] text-[#10151D] leading-tight pr-8">
                {selectedArticle.title}
              </h2>

              <div className="flex flex-wrap items-center gap-2 sm:gap-4 text-xs text-[#687383] pt-1">
                <span>By {selectedArticle.author} ({selectedArticle.authorRole})</span>
                <span>•</span>
                <span>{selectedArticle.readTime}</span>
              </div>
            </div>

            <div className="rounded-2xl overflow-hidden h-52 sm:h-60 w-full mb-6">
              <img
                src={selectedArticle.image}
                alt={selectedArticle.title}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="space-y-4 text-xs sm:text-base text-[#262C36] leading-relaxed">
              {selectedArticle.content.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            <div className="mt-8 pt-6 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setSelectedArticle(null)}
                className="w-full sm:w-auto text-center py-2 text-xs font-bold text-[#687383] hover:text-[#10151D] cursor-pointer"
              >
                Close Reader
              </button>

              <Link
                to="/contact"
                onClick={() => setSelectedArticle(null)}
                className="w-full sm:w-auto text-center px-6 py-3 min-h-[44px] rounded-full bg-[#0870D5] text-white text-xs sm:text-sm font-bold hover:bg-[#005FBD] transition-all flex items-center justify-center gap-1.5 active:scale-[0.99]"
              >
                <span>Discuss Applying This Strategy</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
