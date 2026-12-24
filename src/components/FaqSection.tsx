import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { FaqItem } from '../types.ts';

export const FaqSection: React.FC = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const faqs: FaqItem[] = [
    {
      question: 'How quickly can Appeereo kick off a new marketing or web project?',
      answer:
        'Following our initial discovery conversation and strategy alignment, most sprint campaigns and audits kick off within 3 to 5 business days. Full custom website builds typically begin within one week of scope confirmation.',
    },
    {
      question: 'How do you track and report campaign performance?',
      answer:
        'Transparency is a core pillar at Appeereo. You get direct access to real-time performance dashboards tracking keyword rankings, organic traffic, ROAS, and conversion volumes, accompanied by weekly summaries and monthly strategy reviews.',
    },
    {
      question: 'What makes Appeereo different from traditional marketing agencies?',
      answer:
        'We eliminate bureaucratic account manager runarounds. You work directly with senior growth practitioners, technical developers, and creative directors who execute rapidly, test continuously, and focus strictly on revenue metrics over vanity numbers.',
    },
    {
      question: 'How does your lead capture and WhatsApp integration work?',
      answer:
        'When you submit an enquiry through our portal, your details are instantly recorded in our secure Google Sheets database, a local copy is preserved, and a direct WhatsApp conversation is initiated with our leadership team for immediate response.',
    },
    {
      question: 'Do you offer custom cross-channel packages or standalone services?',
      answer:
        'Both! Many clients begin with a specific pain point—such as an SEO revamp, Paid Ads scale-up, or high-performance website overhaul—before expanding into full-funnel growth management as their returns compound.',
    },
  ];

  return (
    <section id="faq" className="py-14 sm:py-20 lg:py-24 bg-[#F6F8FB] border-t border-[rgba(16,21,29,0.08)] relative">
      <div className="container mx-auto px-4 sm:px-5 max-w-[920px]">
        {/* Header */}
        <div className="text-center max-w-xl mx-auto mb-9 sm:mb-14">
          <div className="inline-flex items-center gap-2 text-[#0870D5] text-xs font-bold tracking-[2px] uppercase mb-3">
            <HelpCircle className="w-4 h-4" />
            Frequently Asked Questions
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold font-['Space_Grotesk'] text-[#10151D] tracking-tight">
            Everything you need <span className="text-[#0870D5]">to know.</span>
          </h2>
          <p className="text-[#687383] text-sm sm:text-base mt-3">
            Clear answers on how we collaborate, measure success, and drive growth.
          </p>
        </div>

        {/* Accordion list */}
        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={idx}
                className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                  isOpen
                    ? 'border-[#0870D5] bg-[#F9FBFE] shadow-sm'
                    : 'border-[rgba(16,21,29,0.12)] bg-white hover:border-gray-300'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="w-full p-4 sm:p-6 text-left flex items-center justify-between gap-3 sm:gap-4 cursor-pointer focus:outline-none"
                  aria-expanded={isOpen}
                >
                  <span className="text-[15px] sm:text-lg font-bold font-['Space_Grotesk'] text-[#10151D] leading-snug">
                    {faq.question}
                  </span>
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 bg-[#0870D5] text-white' : 'bg-gray-100 text-[#687383]'
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-4 sm:px-6 pb-4 sm:pb-6 pt-0 text-sm sm:text-base text-[#687383] leading-relaxed border-t border-blue-50/50 mt-1">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
