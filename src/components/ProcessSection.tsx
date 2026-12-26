import React from 'react';
import { Headphones, Compass, Rocket, LineChart } from 'lucide-react';

export const ProcessSection: React.FC = () => {
  const steps = [
    {
      number: '01',
      title: 'Listen & Learn',
      description:
        'We learn about your business, customers, industry and definition of business success to inform our approach.',
      output: 'Discovery & Growth Analysis',
      icon: Headphones,
    },
    {
      number: '02',
      title: 'Find the Angle',
      description:
        'We define a focused and effective strategy to provide your brand with clear guidance and a unique ‘hook’ to help you stand out.',
      output: 'Quarterly Plan',
      icon: Compass,
    },
    {
      number: '03',
      title: 'Create & Deliver',
      description:
        'Using highly creative and well considered approaches we develop and implement effective conversion pathways and precisely targeted advertising to realise your strategy.',
      output: 'Live Campaigns & Resources',
      icon: Rocket,
    },
    {
      number: '04',
      title: 'Measure & Improve',
      description:
        'We analyse performance information to reinforce successful elements and remove any obstacles. Pro-actively we then seek out further business development opportunities for you.',
      output: 'Weekly & Monthly Reports (KPI & ROI)',
      icon: LineChart,
    },
  ];

  return (
    <section id="process" className="py-14 sm:py-20 lg:py-24 bg-white relative">
      <div className="container mx-auto px-4 sm:px-5 max-w-[1180px]">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 mb-10 sm:mb-16">
          <div>
            <div className="inline-flex items-center gap-2.5 text-[#0870D5] text-xs font-bold tracking-[2px] uppercase mb-3">
              <span className="w-6 h-[2px] bg-current inline-block" />
              HOW WE WORK
            </div>
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-bold font-['Space_Grotesk'] text-[#10151D] leading-[1.08] tracking-tight max-w-2xl">
              From inspiration <span className="text-[#0870D5]">to action.</span>
            </h2>
          </div>
          <p className="text-[#687383] text-sm sm:text-base leading-relaxed max-w-md">
            There is no hidden process – we work openly with you to identify key areas and set key
            stages to effectively drive your brand towards successful business development.
          </p>
        </div>

        {/* 4-Step Process Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div
                key={idx}
                className="pt-6 border-t-2 border-[rgba(16,21,29,0.12)] hover:border-[#0870D5] transition-colors duration-300 group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-[#0870D5] font-['Space_Grotesk'] text-2xl font-bold group-hover:scale-110 transition-transform">
                      {step.number}
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-[#EAF4FF] group-hover:bg-[#0870D5] flex items-center justify-center transition-colors">
                      <Icon className="w-5 h-5 text-[#0870D5] group-hover:text-white transition-colors" />
                    </div>
                  </div>

                  <h3 className="text-xl font-bold font-['Space_Grotesk'] text-[#10151D] mb-3 group-hover:text-[#0870D5] transition-colors">
                    {step.title}
                  </h3>

                  <p className="text-[#687383] text-sm leading-relaxed mb-6">
                    {step.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-gray-100">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#0870D5] bg-[#EAF4FF] px-2.5 py-1 rounded-md inline-block">
                    Output: {step.output}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
