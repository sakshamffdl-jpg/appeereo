import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { FaqItem } from '../../types.ts';

export const LandingFaqSection: React.FC = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const faqs: FaqItem[] = [
    {
      question: 'What digital marketing services does Appeereo Marketing offer?',
      answer:
        'Appeereo offers end-to-end digital growth services including Website Development, SEO & Organic Growth, Social Media Marketing, Branding & Design, Graphic Design, Content Creation, and Paid Advertising—tailored to your brand goals.',
    },
    {
      question: 'How does your SEO & Organic Growth strategy help my business rank higher?',
      answer:
        'We combine technical site audits, page-speed optimization, search-intent keyword mapping, and authority content creation so your brand captures high-intent organic search traffic that compounds month over month.',
    },
    {
      question: 'What is included in Website Development at Appeereo?',
      answer:
        'We design and build fast, mobile-responsive, SEO-ready websites and high-converting landing pages complete with clean UI/UX, analytics tracking, and direct WhatsApp or CRM lead integrations.',
    },
    {
      question: 'How do you handle Social Media Management and Content Creation?',
      answer:
        'Our creative team handles content calendars, Reels and short-form video concepts, graphic creatives, persuasive captions, and consistent publishing tailored to platforms like Instagram and LinkedIn.',
    },
    {
      question: 'Can Appeereo help build or refresh our Branding and Graphic Design?',
      answer:
        'Yes. From visual identity systems, colour palettes, and typography to campaign graphics, social templates, and pitch decks, we craft cohesive branding that makes your business impossible to ignore.',
    },
    {
      question: 'How do you manage Paid Advertisements on Google and Meta?',
      answer:
        'We structure targeted campaigns across Meta (Instagram & Facebook) and Google Ads with multi-variant creative testing, conversion tracking, and ongoing optimization focused on qualified leads and ROI.',
    },
    {
      question: 'How does your pricing work?',
      answer:
        'We offer flexible project-based pricing for websites and branding sprints, as well as monthly retainers for ongoing SEO, social media, content, and paid advertising. During your initial call, we recommend a transparent scope aligned with your budget.',
    },
    {
      question: 'How do we get started with Appeereo Marketing?',
      answer:
        'Simply fill out the enquiry form below or message us directly on WhatsApp. After a quick discovery call to align on your goals and timeline, most projects kick off within 3 to 5 business days.',
    },
  ];

  return (
    <section
      id="faq"
      className="py-14 sm:py-20 lg:py-24 bg-[#F6F8FB] border-t border-[rgba(16,21,29,0.08)] relative scroll-mt-20"
    >
      <div className="container mx-auto px-4 sm:px-6 max-w-[920px]">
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
            Clear answers on our digital marketing services, pricing, timelines, and how we get started.
          </p>
        </div>

        {/* Smooth Accordion List */}
        <div className="space-y-3.5">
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
                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180 bg-[#0870D5] text-white' : 'bg-gray-100 text-[#687383]'
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                <div
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="px-4 sm:px-6 pb-4 sm:pb-6 pt-1 text-sm sm:text-base text-[#687383] leading-relaxed border-t border-blue-50/70">
                      {faq.answer}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
