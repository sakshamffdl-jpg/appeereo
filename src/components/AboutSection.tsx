import React from 'react';
import { ArrowUpRight } from 'lucide-react';

interface AboutSectionProps {
  onOpenEnquiry: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onOpenEnquiry }) => {
  const stats = [
    { number: '120+', label: 'Brands scaled', desc: 'Across tech, retail and other sectors.' },
    { number: '98%', label: 'Clients retained', desc: 'Long-term working relationships.' },
    { number: '$18M+', label: 'Revenue generated', desc: 'Direct impact on client business.' },
    { number: '4.9★', label: 'Client satisfaction', desc: 'Client campaign rating.' },
  ];

  return (
    <section id="about" className="relative py-14 sm:py-20 lg:py-24 bg-[#0870D5] text-white overflow-hidden">
      {/* Background Watermark A */}
      <span
        className="hidden sm:block absolute -right-10 -bottom-28 text-[340px] sm:text-[440px] font-extrabold font-['Space_Grotesk'] text-white/5 pointer-events-none select-none leading-none"
        aria-hidden="true"
      >
        A.
      </span>

      <div className="container mx-auto px-4 sm:px-5 max-w-[1180px] relative z-10 space-y-12 sm:space-y-16 lg:space-y-20">
        {/* Top Section: Manifesto & Dual Imagery */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 items-center">
          {/* Left: Copy & Mission */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2.5 text-[#C5E4FF] text-xs font-bold tracking-[2px] uppercase">
              <span className="w-6 h-[2px] bg-current inline-block" />
              THE APPEEREO WAY
            </div>

            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-bold font-['Space_Grotesk'] leading-[1.08] tracking-tight">
              We don’t do <span className="text-[#B9E0FF]">‘forgotten’</span> – <br />
              we do ‘effective’.
            </h2>

            <p className="text-white/85 text-base sm:text-lg leading-relaxed font-normal">
              The online environment is highly competitive and your brand doesn’t need to be ‘louder
              than the rest’ to be recognised. Appeereo is a digital marketing agency which utilises
              expert strategy, creative and analytical skills to help businesses effectively establish
              and develop their online presence and successfully advance their business.
            </p>

            <p className="text-white/75 text-sm leading-relaxed">
              Whether you are an emerging business aiming to become a market leader or an
              established company redefining your online approach, we consider your business
              development to be as important as our own. We aim to provide effective digital
              solutions and strategies to help you realise valuable business outcomes.
            </p>

            <div className="pt-2">
              <button
                type="button"
                onClick={onOpenEnquiry}
                className="inline-flex items-center justify-center gap-1.5 min-h-[40px] px-5 py-2.5 rounded-full text-sm font-bold text-[#10151D] bg-white hover:bg-[#F6F8FB] hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200 cursor-pointer active:scale-[0.99]"
              >
                Let's make something better
                <ArrowUpRight className="w-3.5 h-3.5 text-[#0870D5]" />
              </button>
            </div>
          </div>

          {/* Right: Modern Visual Agency Imagery */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-3xl overflow-hidden border-2 border-white/20 shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1000&q=80"
                alt="Appeereo Marketing strategy team in collaborative work session"
                className="w-full h-[240px] sm:h-[380px] lg:h-[420px] object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

              <div className="absolute bottom-3 sm:bottom-6 left-3 sm:left-6 right-3 sm:right-6 p-3 sm:p-4 rounded-2xl bg-[#10151D]/85 backdrop-blur-md border border-white/15 flex items-center gap-3 sm:gap-4">
                <img
                  src="/assets/aistudio/logo-white-transparent.png"
                  alt="Appeereo Official Monogram"
                  className="w-9 sm:w-12 h-9 sm:h-12 object-contain shrink-0 drop-shadow-[0_4px_12px_rgba(39,140,255,0.4)]"
                />
                <div>
                  <h4 className="text-xs sm:text-sm font-bold text-white font-['Space_Grotesk']">
                    Expertise &amp; Business Development
                  </h4>
                  <p className="text-[11px] sm:text-xs text-white/75 mt-0.5">
                    Each brand we undertake benefits from direct involvement from our founders.
                  </p>
                </div>
              </div>
            </div>

            {/* Inset Secondary Image Card */}
            <div className="hidden sm:block absolute -top-6 sm:right-4 lg:-right-4 w-40 lg:w-44 rounded-2xl overflow-hidden border-2 border-white/30 shadow-xl">
              <img
                src="https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=600&q=80"
                alt="Brand design studio sprint"
                className="w-full h-28 lg:h-32 object-cover"
                loading="lazy"
              />
            </div>
          </div>
        </div>

        {/* Impact Numbers Metrics Strip */}
        <div className="pt-8 border-t border-white/20">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 lg:gap-8">
            {stats.map((item, idx) => (
              <div
                key={idx}
                className="p-4 lg:p-0 rounded-2xl bg-white/10 lg:bg-transparent border border-white/10 lg:border-0 space-y-1"
              >
                <div className="text-2xl sm:text-3xl lg:text-5xl font-extrabold font-['Space_Grotesk'] tracking-tight text-white tabular-nums">
                  {item.number}
                </div>
                <div className="text-[11px] sm:text-xs lg:text-sm font-bold text-[#C5E4FF] uppercase tracking-wider">
                  {item.label}
                </div>
                <div className="text-[10px] sm:text-xs text-white/75 leading-snug">
                  {item.desc}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
