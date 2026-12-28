import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { FaqItem } from '../types.ts';

export const FaqSection: React.FC = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const faqs: FaqItem[] = [
    {
      question: 'How soon can you start new marketing and/or website work?',
      answer:
        'After initial discussions and strategy definition most marketing and audit work can commence within 3-5 working days. Custom websites generally commence within one week of confirming project scope.',
    },
    {
      question: 'How do you monitor and report on advertising performance?',
      answer:
        'We provide online portals where you can view key performance indicators relating to search engine rankings, website visitors and ad returns on advertising expenditure, together with conversions. We also provide regular reports (weekly) and periodic strategy reviews to update you.',
    },
    {
      question: 'What distinguishes you from other marketing agencies?',
      answer:
        'Unlike other agencies, at Appeereo you work with experienced experts across marketing, technology and creative disciplines. We concentrate on delivering well considered strategies, efficiently implementing them and continuously testing to realise positive business outcomes – avoiding reliance on non-business relevant ‘flashy’ indicators.',
    },
    {
      question: 'How do you collect leads and use WhatsApp?',
      answer:
        'We log details of customer enquiries in a Google spreadsheet to help to effectively manage leads. Further, a WhatsApp chat can be opened to allow your team to contact prospective clients.',
    },
    {
      question: 'Do you provide bundled and/or single service options?',
      answer:
        'Yes – you can select specific services such as SEO enhancement, advertising, social media and website work. Alternatively, you can combine selected services to form an integrated digital business development solution which is personalised to meet your business’ particular needs.',
    },
  ];

  return (
    <section id="faq" className="py-14 sm:py-20 lg:py-24 bg-[#F6F8FB] border-t border-[rgba(16,21,29,0.08)] relative">
      <div className="container mx-auto px-4 sm:px-5 max-w-[920px]">
        {/* Header */}
        <div className="text-center max-w-xl mx-auto mb-9 sm:mb-14">
          <div className="inline-flex items-center gap-2 text-[#0870D5] text-xs font-bold tracking-[2px] uppercase mb-3">
            <HelpCircle className="w-4 h-4" />
            FREQUENTLY ASKED QUESTIONS
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold font-['Space_Grotesk'] text-[#10151D] tracking-tight">
            Everything you need <span className="text-[#0870D5]">to know.</span>
          </h2>
          <p className="text-[#687383] text-sm sm:text-base mt-3">
            Information on how we work and how we help to further develop your business using
            effective digital services.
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
