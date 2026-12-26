import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  Sparkles,
  Target,
  Compass,
  Lightbulb,
  Layers,
  Award,
  TrendingUp,
  Search,
  Palette,
  Code2,
  Share2,
  PenTool,
  Megaphone,
} from 'lucide-react';

interface AboutPageProps {
  onOpenEnquiry: (serviceName?: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onOpenEnquiry }) => {
  const whatWeDo = [
    {
      num: '1.',
      title: 'SEO & Digital Growth',
      slug: 'seo',
      icon: Search,
      desc: 'We help businesses improve their online visibility through strategic Search Engine Optimization (SEO), keyword research, on-page optimization, technical SEO, and content strategies. Our focus is on improving search engine rankings, increasing organic traffic, and connecting your business with people actively searching for your products or services.',
    },
    {
      num: '2.',
      title: 'Graphic Design & Brand Identity',
      slug: 'graphic-design',
      icon: Palette,
      desc: 'Strong visuals create lasting impressions. We develop creative graphic designs, marketing materials, social media creatives, and brand visuals that communicate your business personality. Our goal is to build a recognizable and consistent brand identity that makes your company stand out in the marketplace.',
    },
    {
      num: '3.',
      title: 'Paid Advertising & Performance Marketing',
      slug: 'paid-advertising',
      icon: Megaphone,
      desc: 'We create strategic paid advertising campaigns designed to reach the right audience and generate meaningful business opportunities. Through platforms such as Google Ads and Meta Ads, we help businesses increase brand awareness, generate leads, drive website traffic, and improve advertising performance.',
    },
    {
      num: '4.',
      title: 'Website Development',
      slug: 'website-development',
      icon: Code2,
      desc: 'Your website is often the first impression customers have of your business. We develop professional, responsive, user-friendly websites that reflect your brand identity and provide a seamless browsing experience. Our focus is on combining attractive design, functionality, performance, and search engine-friendly structures.',
    },
    {
      num: '5.',
      title: 'Social Media Marketing',
      slug: 'social-media',
      icon: Share2,
      desc: 'We help brands build meaningful connections with their audiences through strategic social media marketing. From content planning and platform management to creative campaigns and audience engagement, we develop social media strategies that improve brand awareness, strengthen online communities, and support business growth.',
    },
    {
      num: '6.',
      title: 'Content Creation',
      slug: 'content-strategy',
      icon: PenTool,
      desc: "Powerful content helps brands communicate, connect, and convert. We create engaging digital content, promotional creatives, captions, marketing copy, and brand-focused communication that captures attention and delivers your message effectively. Every piece of content is developed to support your brand's voice and marketing objectives.",
    },
  ];

  const whyChoose = [
    {
      title: 'Creative Thinking',
      desc: 'Fresh ideas and innovative concepts that help brands stand out.',
      icon: Lightbulb,
    },
    {
      title: 'Strategic Execution',
      desc: 'Marketing solutions planned around business objectives.',
      icon: Target,
    },
    {
      title: 'Complete Digital Solutions',
      desc: 'Multiple creative and marketing services under one roof.',
      icon: Layers,
    },
    {
      title: 'Brand-Focused Approach',
      desc: 'Consistent communication and a strong digital identity.',
      icon: Award,
    },
    {
      title: 'Growth-Oriented Mindset',
      desc: 'A continuous focus on improving visibility, engagement, and performance.',
      icon: TrendingUp,
    },
  ];

  return (
    <div className="pt-20 sm:pt-24 pb-16 sm:pb-24 bg-[#F6F8FB]">
      {/* Top Breadcrumb */}
      <div className="container mx-auto px-4 sm:px-5 max-w-[1180px] pt-4 sm:pt-6 mb-5 sm:mb-8">
        <div className="flex items-center gap-2 text-xs font-semibold text-[#687383]">
          <Link to="/" className="hover:text-[#0870D5] transition-colors">
            Home
          </Link>
          <span>/</span>
          <span className="text-[#10151D]">About Appeereo Marketing</span>
        </div>
      </div>

      {/* Hero Manifesto */}
      <section className="container mx-auto px-4 sm:px-5 max-w-[1180px] mb-12 sm:mb-16">
        <div className="rounded-3xl bg-[#0870D5] text-white p-6 sm:p-12 lg:p-14 relative overflow-hidden shadow-2xl">
          <span
            className="hidden sm:block absolute -right-8 -bottom-24 text-[360px] font-black font-['Space_Grotesk'] text-white/5 pointer-events-none select-none leading-none"
            aria-hidden="true"
          >
            A.
          </span>

          <div className="max-w-4xl relative z-10 space-y-5 sm:space-y-6">
            <div className="flex items-center gap-3.5">
              <img
                src="/assets/aistudio/logo-white-transparent.png"
                alt="Appeereo Official Monogram"
                className="w-10 h-10 sm:w-12 sm:h-12 object-contain shrink-0 drop-shadow-[0_4px_16px_rgba(255,255,255,0.35)]"
              />
              <div className="inline-flex items-center gap-2.5 text-[#C5E4FF] text-xs font-bold tracking-[2px] uppercase">
                <span className="w-4 h-[2px] bg-current inline-block" />
                About Appeereo Marketing
              </div>
            </div>

            <h1 className="text-[28px] sm:text-5xl lg:text-6xl font-bold font-['Space_Grotesk'] leading-[1.08] tracking-tight">
              Where Creative Minds Meet{' '}
              <span className="text-[#B9E0FF]">Digital Innovation</span>
            </h1>

            <div className="space-y-4 text-white/90 text-sm sm:text-base leading-relaxed">
              <p>
                Founded in April 2026 by <strong>Saksham Matta</strong>, Appeereo is a full-service
                digital marketing company built with a vision to help businesses establish a powerful
                digital presence, strengthen their brand identity, and achieve sustainable growth in
                an increasingly competitive digital world.
              </p>
              <p>
                We believe that every business has a unique story, a vision worth sharing, and the
                potential to make a lasting impact. Our mission is to turn those possibilities into
                meaningful digital experiences through creativity, strategic thinking, and innovative
                marketing solutions. At Appeereo, we bring together creative minds, modern
                technology, and result-oriented strategies to help brands connect with their
                audiences, build credibility, and grow with confidence.
              </p>
              <p className="text-white/80">
                As a fully digital company, we work with businesses looking to improve their online
                visibility, attract potential customers, and create a strong position in their
                respective industries. Whether you are a startup building your identity, an
                established company looking to expand, or a growing brand ready to explore new
                opportunities, we provide digital solutions designed around your business
                objectives.
              </p>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row gap-3 sm:gap-4">
              <button
                type="button"
                onClick={() => onOpenEnquiry('Partner with Appeereo')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[48px] px-8 py-3.5 rounded-full font-bold text-[#10151D] bg-white hover:bg-[#F6F8FB] hover:shadow-xl hover:-translate-y-0.5 transition-all cursor-pointer text-sm active:scale-[0.99]"
              >
                <span>Start a Conversation</span>
                <ArrowUpRight className="w-4 h-4 text-[#0870D5]" />
              </button>
              <Link
                to="/services"
                className="w-full sm:w-auto inline-flex items-center justify-center min-h-[48px] px-7 py-3.5 rounded-full font-bold text-white border border-white/40 hover:bg-white/10 transition-all text-sm active:scale-[0.99]"
              >
                View All Services →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Our Approach to Digital Growth */}
      <section className="container mx-auto px-4 sm:px-5 max-w-[1180px] mb-12 sm:mb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-white rounded-3xl p-6 sm:p-10 lg:p-12 border border-[rgba(16,21,29,0.12)] shadow-sm">
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2 text-[#0870D5] text-xs font-bold tracking-[2px] uppercase">
              <Compass className="w-4 h-4" />
              <span>Methodology</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-bold font-['Space_Grotesk'] text-[#10151D]">
              Our Approach to Digital Growth
            </h2>
            <div className="space-y-3.5 text-sm sm:text-base text-[#687383] leading-relaxed">
              <p>
                At Appeereo, we understand that digital success is more than just having a website
                or maintaining social media accounts. It is about creating a consistent brand
                experience, reaching the right audience, communicating the right message, and
                turning opportunities into measurable business growth.
              </p>
              <p>
                Our approach combines creativity with performance. We begin by understanding your
                business, industry, target audience, and long-term goals. Based on these insights,
                we develop tailored digital marketing strategies that align with your brand identity
                and business vision.
              </p>
              <p>
                From improving search engine rankings to designing impactful graphics, managing
                social media platforms, running targeted advertising campaigns, and developing
                professional websites, we focus on building a complete digital ecosystem that
                supports your brand at every stage.
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-2xl overflow-hidden border border-[rgba(16,21,29,0.1)] h-[240px] sm:h-[340px] relative">
            <img
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1000&q=80"
              alt="Appeereo Marketing digital strategy collaboration"
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* What We Do */}
      <section className="container mx-auto px-4 sm:px-5 max-w-[1180px] mb-12 sm:mb-16">
        <div className="max-w-2xl mb-8 sm:mb-12">
          <div className="text-xs font-bold uppercase tracking-widest text-[#0870D5] mb-2">
            Capabilities
          </div>
          <h2 className="text-2xl sm:text-4xl font-bold font-['Space_Grotesk'] text-[#10151D]">
            What We Do
          </h2>
          <p className="text-sm sm:text-base text-[#687383] mt-2 leading-relaxed">
            We offer a comprehensive range of digital marketing and creative services to help
            businesses grow, compete, and stand out online.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {whatWeDo.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.title}
                to={`/services/${item.slug}`}
                className="group bg-white rounded-2xl p-6 border border-[rgba(16,21,29,0.12)] shadow-xs hover:-translate-y-1 hover:border-[#0870D5]/50 hover:shadow-lg transition-all flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="w-11 h-11 rounded-xl bg-[#EAF4FF] text-[#0870D5] flex items-center justify-center group-hover:bg-[#0870D5] group-hover:text-white transition-colors">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-mono font-bold text-[#0870D5]">{item.num}</span>
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold font-['Space_Grotesk'] text-[#10151D] group-hover:text-[#0870D5] transition-colors">
                    {item.num} {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#687383] leading-relaxed">{item.desc}</p>
                </div>

                <div className="pt-3 border-t border-gray-100 flex items-center justify-between text-xs font-bold text-[#0870D5]">
                  <span>Explore Service</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Our Mission & Our Vision */}
      <section className="container mx-auto px-4 sm:px-5 max-w-[1180px] mb-12 sm:mb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-3xl bg-white p-6 sm:p-9 border border-[rgba(16,21,29,0.12)] shadow-sm space-y-3">
            <div className="w-11 h-11 rounded-xl bg-[#EAF4FF] text-[#0870D5] flex items-center justify-center">
              <Target className="w-5 h-5" />
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold font-['Space_Grotesk'] text-[#10151D]">
              Our Mission
            </h2>
            <p className="text-sm sm:text-base text-[#687383] leading-relaxed">
              Our mission is to empower businesses with creative, accessible, and result-driven
              digital marketing solutions. We aim to simplify the digital growth journey by
              combining innovative ideas, strategic marketing, and quality execution. We want every
              brand we work with to gain greater visibility, establish credibility, connect with the
              right audience, and achieve meaningful growth in its industry.
            </p>
          </div>

          <div className="rounded-3xl bg-white p-6 sm:p-9 border border-[rgba(16,21,29,0.12)] shadow-sm space-y-3">
            <div className="w-11 h-11 rounded-xl bg-[#EAF4FF] text-[#0870D5] flex items-center justify-center">
              <Sparkles className="w-5 h-5" />
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold font-['Space_Grotesk'] text-[#10151D]">
              Our Vision
            </h2>
            <p className="text-sm sm:text-base text-[#687383] leading-relaxed">
              We envision building Appeereo into a trusted digital marketing partner for businesses
              across industries. Our vision is to create a digital environment where creativity meets
              technology and every business, regardless of its size, has the opportunity to build a
              strong identity, reach a wider audience, and compete confidently in the digital
              marketplace.
            </p>
          </div>
        </div>
      </section>

      {/* Why Choose Appeereo? */}
      <section className="container mx-auto px-4 sm:px-5 max-w-[1180px] mb-12 sm:mb-16">
        <div className="max-w-3xl mb-8 sm:mb-10 space-y-2">
          <div className="text-xs font-bold uppercase tracking-widest text-[#0870D5]">
            Our Difference
          </div>
          <h2 className="text-2xl sm:text-4xl font-bold font-['Space_Grotesk'] text-[#10151D]">
            Why Choose Appeereo?
          </h2>
          <p className="text-sm sm:text-base text-[#687383] leading-relaxed">
            What makes Appeereo different is our belief that every brand deserves an individual
            approach. We do not believe in one-size-fits-all marketing. We focus on understanding
            the unique requirements of every business and developing solutions that reflect its
            goals, audience, and identity.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-5">
          {whyChoose.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="p-5 sm:p-6 rounded-2xl bg-white border border-[rgba(16,21,29,0.12)] shadow-xs hover:-translate-y-1 hover:border-[#0870D5]/50 transition-all space-y-3"
              >
                <div className="w-10 h-10 rounded-xl bg-[#EAF4FF] text-[#0870D5] flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold font-['Space_Grotesk'] text-[#10151D]">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#687383] leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Let's Build Something Remarkable Together */}
      <section className="container mx-auto px-4 sm:px-5 max-w-[1180px]">
        <div className="rounded-3xl bg-[#10151D] text-white p-6 sm:p-12 border border-white/10 text-center space-y-4 shadow-2xl">
          <h2 className="text-2xl sm:text-4xl font-bold font-['Space_Grotesk']">
            Let's Build Something Remarkable Together
          </h2>
          <p className="text-white/80 text-xs sm:text-base max-w-2xl mx-auto leading-relaxed">
            At Appeereo, we see every partnership as an opportunity to create something meaningful.
            We are here to help businesses move beyond traditional boundaries, embrace digital
            possibilities, and build brands that people recognize, trust, and remember.
          </p>
          <p className="text-white/70 text-xs sm:text-sm max-w-xl mx-auto">
            Your ideas deserve the right strategy, your brand deserves the right identity, and your
            business deserves the opportunity to grow.
          </p>
          <p className="text-[#82C1FF] text-xs sm:text-sm font-bold tracking-wide">
            Appeereo – Where Creative Minds Meet Digital Innovation.
          </p>
          <div className="pt-2">
            <button
              type="button"
              onClick={() => onOpenEnquiry('About Page CTA')}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl font-bold text-white bg-[#0870D5] hover:bg-[#005FBD] transition-all shadow-md shadow-[#0870D5]/25 cursor-pointer text-sm active:scale-[0.99]"
            >
              <span>Schedule Discovery Call</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
