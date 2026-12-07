import React from 'react';
import { Headphones, Compass, Rocket, LineChart } from 'lucide-react';

export const ProcessSection: React.FC = () => {
  const steps = [
    {
      number: '01',
      title: 'Listen & learn',
      description:
        'We get to know your business, audience, challenges, competitive landscape, and what true commercial success looks like to you.',
      output: 'Discovery audit & growth baseline',
      icon: Headphones,
    },
    {
      number: '02',
      title: 'Find the angle',
      description:
        'We shape a practical, high-impact strategy that gives your brand clear direction, a distinctive message, and a reason to stand out.',
      output: 'Quarterly execution roadmap',
      icon: Compass,
    },
    {
      number: '03',
      title: 'Create & launch',
      description:
        'We bring the blueprint to life through sharp creative, thoughtful development, conversion-first funnels, and precision-targeted campaigns.',
      output: 'Live campaigns & digital assets',
      icon: Rocket,
    },
    {
      number: '04',
      title: 'Measure & refine',
      description:
        'We extract insights from cold, hard data, double down on what works, eliminate friction, and proactively pursue your next scale opportunity.',
      output: 'Weekly KPI & ROI reports',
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
              How we work
            </div>
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-bold font-['Space_Grotesk'] text-[#10151D] leading-[1.08] tracking-tight max-w-2xl">
              From first thought to <span className="text-[#0870D5]">real traction.</span>
            </h2>
          </div>
          <p className="text-[#687383] text-sm sm:text-base leading-relaxed max-w-sm">
            No mystery process. Just transparent collaboration, clear priorities, and purposeful
            milestones that keep your brand moving.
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
