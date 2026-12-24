import { ServiceItem, PortfolioItem, ArticleItem, CompanyReview } from '../types.ts';

export const ALL_SERVICES: ServiceItem[] = [
  {
    id: 'seo',
    slug: 'seo',
    number: '01 / DISCOVER',
    category: 'search',
    categoryLabel: 'Search & Performance',
    title: 'SEO & Search Growth',
    tagline: 'Dominate organic search results and turn search intent into recurring revenue.',
    description:
      'Get found by the people already looking for what you do, with useful content, technical health, and smarter search engine optimisation.',
    longDescription:
      'Our SEO methodology moves beyond superficial keyword stuffing. We engineer search authority from the foundation: solving deep technical crawlability bottlenecks, building topic authority clusters, earning high-trust industry backlinks, and optimizing for high-converting buyer intent.',
    features: [
      'Comprehensive Core Web Vitals & Technical Architecture Audit',
      'High-Intent Keyword Clustering & Semantic Topic Mapping',
      'Editorial Content Production with Rank-Predictive Optimization',
      'White-Hat Digital PR, Link Earning & Authority Building',
      'Google Search Console, GA4 & Rank Tracking Dashboard',
      'Local Map Pack & Multi-Location SEO Optimization',
    ],
    deliverables: [
      'Full Technical Diagnostic Document (100+ checkpoints)',
      'Quarterly Content Roadmap with Exact Search Intent Prompts',
      'Schema.org Rich Snippet & Structured Data Implementation',
      'Monthly Real-Time Organic Growth Reporting & Video Walkthrough',
    ],
    metrics: '+310%',
    metricsLabel: 'Avg. Organic Pipeline Growth',
    image:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&w=800&q=80',
    ],
    iconName: 'Search',
    ctaText: 'Boost your visibility',
    pricingTiers: [
      {
        name: 'SEO Foundation',
        price: '₹35,000',
        period: '/ month',
        description: 'Ideal for local businesses and emerging brands aiming to secure category rank.',
        highlights: [
          'Full technical audit & fix implementation',
          'Up to 30 tracked high-intent keywords',
          '2 rank-optimized articles per month',
          'Google Business profile optimization',
          'Monthly performance report',
        ],
      },
      {
        name: 'Growth Engine',
        price: '₹65,000',
        period: '/ month',
        description: 'Designed for scaling companies wanting aggressive organic market share capture.',
        isPopular: true,
        highlights: [
          'Continuous technical maintenance & Core Web Vitals',
          'Up to 80 tracked keywords & competitor gap mapping',
          '5 authority long-form content assets per month',
          'Active digital PR & contextual link building',
          'Bi-weekly strategic reviews & custom dashboard',
        ],
      },
      {
        name: 'Enterprise Dominance',
        price: '₹1,20,000',
        period: '/ month',
        description: 'Full-spectrum programmatic SEO and international multi-lingual growth.',
        highlights: [
          'Unlimited keyword tracking across global territories',
          'Programmatic landing page architecture',
          '10+ high-production articles + multimedia syndication',
          'High-tier press outreach & brand mentions',
          'Dedicated senior SEO strategist & weekly Slack access',
        ],
      },
    ],
    faq: [
      {
        question: 'How long before we see measurable organic growth?',
        answer:
          'While technical fixes often show indexation improvements within 2 to 4 weeks, significant organic keyword jumps and qualified pipeline growth typically materialize within 3 to 6 months as search engines recognize compound domain authority.',
      },
      {
        question: 'Do you guarantee #1 rankings on Google?',
        answer:
          'Any agency that guarantees specific #1 rankings is violating Google guidelines. What Appeereo guarantees is best-in-class technical rigor, predictive search volume modeling, and white-hat execution that consistently outperforms competitors.',
      },
      {
        question: 'Do you write the content, or do we have to provide it?',
        answer:
          'Our in-house editorial team researches, outlines, and crafts publication-ready articles reviewed by subject matter experts. You simply review and approve before publishing.',
      },
    ],
  },
  {
    id: 'social',
    slug: 'social-media',
    number: '02 / CONNECT',
    category: 'creative',
    categoryLabel: 'Creative & Social',
    title: 'Social Media Marketing',
    tagline: 'Stop the scroll, spark authentic conversations, and build cult brand loyalty.',
    description:
      'Build a recognisable voice and loyal community with thumb-stopping creative that earns organic attention and conversation in the feed.',
    longDescription:
      'Social media is no longer about broadcast scheduling; it is about cultural relevance and emotional resonance. We develop end-to-end creative campaigns, short-form reels/TikTok videos, provocative hooks, and community nurture systems that transform passive scrollers into passionate brand advocates.',
    features: [
      'Original Short-Form Video Direction & High-Frequency Editing',
      'Platform-Native Creative Production (Instagram, LinkedIn, X, YouTube Shorts)',
      'Community Management, Direct Message Engagement & Sentiment Tracking',
      'Influencer Collaboration & Co-Created Brand Integrations',
      'Brand Voice Guidelines & Trend Jacking Playbooks',
      'Monthly Creative Sprints & Performance Attribution',
    ],
    deliverables: [
      'Monthly Content Calendar with Video Scripts & Storyboards',
      'Full Asset Pack (Reels, Carousels, Static Graphics, Stories)',
      'Active Daily Community Engagement & Moderation',
      'Quarterly Creative Retrospective & Viral Hook Library',
    ],
    metrics: '3.4x',
    metricsLabel: 'Community Engagement Lift',
    image:
      'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1533750349088-cd871a92f312?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1516251193007-45ef944ab0c6?auto=format&fit=crop&w=800&q=80',
    ],
    iconName: 'Share2',
    ctaText: 'Start conversations',
    pricingTiers: [
      {
        name: 'Brand Pulse',
        price: '₹30,000',
        period: '/ month',
        description: 'Consistent, aesthetic presence for modern brands establishing trust.',
        highlights: [
          '12 high-production feed posts & carousels / month',
          '4 edited short-form reels / videos',
          'Caption copywriting & hashtag intelligence',
          'Weekly feed curation and scheduling',
          'Monthly analytics recap',
        ],
      },
      {
        name: 'Viral Catalyst',
        price: '₹55,000',
        period: '/ month',
        description: 'High-frequency creative engine designed for rapid audience acquisition.',
        isPopular: true,
        highlights: [
          '20 custom assets per month (including 10 Reels/TikToks)',
          'Daily community interaction & DM response protocol',
          'Trend identification & rapid creative turnarounds',
          'Influencer outreach & product seeding management',
          'Bi-weekly creative iteration calls',
        ],
      },
      {
        name: 'Full Studio',
        price: '₹95,000',
        period: '/ month',
        description: 'Complete bespoke studio takeover with on-location shoot direction.',
        highlights: [
          'Full-service multi-channel management (IG, LinkedIn, YouTube)',
          '25+ videos & custom motion graphics per month',
          'Dedicated creative director, copywriter & video editor',
          'Paid social amplification collaboration',
          'Priority WhatsApp communication channel',
        ],
      },
    ],
    faq: [
      {
        question: 'Which social platforms do you specialize in?',
        answer:
          'We produce bespoke creative tailored for Instagram, LinkedIn, YouTube Shorts, X (Twitter), and TikTok, adapting tone and format to each platform’s unique algorithm.',
      },
      {
        question: 'Can you shoot videos in our location or office?',
        answer:
          'Yes. We coordinate on-site shooting days, or you can send us raw footage and product samples for our studio to shoot, edit, and color-grade.',
      },
      {
        question: 'How do you measure social media ROI?',
        answer:
          'We measure quantitative metrics like qualified referral traffic, link clicks, direct message leads, and engagement rate, as well as qualitative brand sentiment.',
      },
    ],
  },
  {
    id: 'branding',
    slug: 'branding',
    number: '03 / DEFINE',
    category: 'creative',
    categoryLabel: 'Creative & Social',
    title: 'Branding & Design',
    tagline: 'Distinctive visual identities and positioning that make your brand unmistakable.',
    description:
      'Create an unmistakable identity with clear messaging, cohesive visual systems, and a memorable point of view that stands the test of time.',
    longDescription:
      'A great brand is not just a logo; it is the gut feeling a person gets when they encounter your business. We engineer comprehensive brand worlds: from foundational market positioning and voice guidelines to logo suites, custom typography pairings, packaging, and digital design systems.',
    features: [
      'Brand Discovery & Strategic Market Differentiation Analysis',
      'Primary & Secondary Logo Architecture with Scalable Vector Assets',
      'Color Palette Engineering with Accessibility Contrast Verification',
      'Typography Hierarchy & Curated Font Licensing Consultation',
      'Brand Identity Guidelines Bible (50+ page style system)',
      'Digital & Physical Collateral (Business cards, decks, packaging, merchandise)',
    ],
    deliverables: [
      'Comprehensive Brand Guideline Book (PDF & Figma)',
      'Full Vector Asset Suite (SVG, AI, EPS, PNG, WebP)',
      'Custom Presentation Pitch Deck Template',
      'Social Media Style Kit & Header Templates',
    ],
    metrics: '100%',
    metricsLabel: 'Custom Bespoke Identity',
    image:
      'https://images.unsplash.com/photo-1600132806370-bf17e65e942f?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?auto=format&fit=crop&w=800&q=80',
    ],
    iconName: 'Palette',
    ctaText: 'Stand out with purpose',
    pricingTiers: [
      {
        name: 'Brand Identity Sprint',
        price: '₹50,000',
        period: 'one-time',
        description: 'For early-stage companies and rebrands needing foundational excellence.',
        highlights: [
          'Logo design suite (Primary, Secondary, Monogram)',
          'Curated color palette & typography pairing',
          '30-page Brand Guidelines PDF',
          'Social media starter kit (Avatars, Banners)',
          'Delivered in 2 to 3 weeks',
        ],
      },
      {
        name: 'Complete Brand System',
        price: '₹95,000',
        period: 'one-time',
        description: 'Full-spectrum visual and verbal identity for companies ready to lead.',
        isPopular: true,
        highlights: [
          'Comprehensive positioning & brand narrative bible',
          'Full logo suite, pattern library & iconography',
          '60-page Design System (Figma + PDF)',
          'Investor pitch deck & sales collateral templates',
          'Packaging, stationary & merchandise concepts',
        ],
      },
      {
        name: 'Enterprise World',
        price: '₹1,60,000',
        period: 'one-time',
        description: 'Multi-sub-brand architecture, global IP guidelines, and 3D asset creation.',
        highlights: [
          'Multi-tier brand architecture (parent + product sub-brands)',
          'Custom 3D graphic renders & animated brand motion stingers',
          'Full UI component kit for web and app development',
          'Trademark readiness visual auditing',
          'Direct creative director workshops with leadership',
        ],
      },
    ],
    faq: [
      {
        question: 'What is the typical turnaround time for a complete brand identity?',
        answer:
          'Our Brand Identity Sprint takes approximately 2 to 3 weeks. A Complete Brand System takes 4 to 6 weeks, which includes strategic discovery workshops, multiple moodboard directions, and revisions.',
      },
      {
        question: 'How many design concepts do we get to choose from?',
        answer:
          'We present 3 distinct, fully fleshed-out conceptual directions showcasing the logo in real-world mockups (billboards, packaging, mobile apps) so you can evaluate the complete brand world.',
      },
      {
        question: 'Do we own full copyright and intellectual property?',
        answer:
          '100%. Upon final sign-off and payment, all vector source files, intellectual property rights, and design assets are transferred completely to your business.',
      },
    ],
  },
  {
    id: 'paid-ads',
    slug: 'paid-advertising',
    number: '04 / CONVERT',
    category: 'search',
    categoryLabel: 'Search & Performance',
    title: 'Paid Advertising (PPC)',
    tagline: 'Precision audience targeting and relentless conversion optimization that scales revenue.',
    description:
      'Put your highest-value offers in front of high-intent buyers with scientific audience targeting, creative testing, and ruthless ROAS management.',
    longDescription:
      'Stop burning marketing budgets on vanity clicks. We run paid advertising with institutional rigor: structured Google Search/Shopping funnels, algorithmic Meta (Instagram/Facebook) multi-variant creative testing, high-ticket B2B LinkedIn campaigns, and attribution modeling that accounts for every dollar spent.',
    features: [
      'High-Intent Google Search, Shopping & Performance Max Campaigns',
      'Meta Ads (Instagram & Facebook) Dynamic Retargeting & Lookalike Modeling',
      'B2B LinkedIn ABM (Account-Based Marketing) Lead Generation',
      'Creative Ad Matrix Testing (Hooks, Formats, Video UGC, Statics)',
      'Server-Side Tracking, Google Tag Manager & Conversion API Setup',
      'Weekly ROAS & Customer Acquisition Cost (CAC) Management',
    ],
    deliverables: [
      'Custom Analytics & Attribution Dashboard (Looker Studio / Live Link)',
      'Bi-Weekly Creative Refresh Pack (Copy, Visuals, Video Cuts)',
      'Negative Keyword Scrubbing & Audience Exclusion Tuning',
      'Landing Page Conversion Rate Optimization (CRO) Feedback',
    ],
    metrics: '4.2x',
    metricsLabel: 'Average Return on Ad Spend (ROAS)',
    image:
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80',
    ],
    iconName: 'Target',
    ctaText: 'Make every click count',
    pricingTiers: [
      {
        name: 'Starter Scale',
        price: '₹35,000',
        period: '/ month',
        description: 'For ad spends up to ₹2,00,000 / month across 1-2 primary channels.',
        highlights: [
          'Single or dual channel management (Google or Meta)',
          'Up to 4 custom ad creatives produced monthly',
          'Conversion tracking & Pixel / CAPI setup',
          'Bi-weekly performance report',
          'Budget recommendation & bid management',
        ],
      },
      {
        name: 'Growth Performance',
        price: '₹60,000',
        period: '/ month',
        description: 'For ad spends up to ₹6,00,000 / month requiring rapid creative iteration.',
        isPopular: true,
        highlights: [
          'Omnichannel strategy (Google Search + Shopping + Meta + Remarketing)',
          'Up to 12 bespoke ad creative variations monthly',
          'Landing page A/B split testing recommendations',
          'Audience segmentation & Lookalike expansion',
          'Weekly strategy calls & real-time dashboard',
        ],
      },
      {
        name: 'Enterprise Scale',
        price: '₹1,10,000',
        period: '/ month',
        description: 'For ad spends exceeding ₹6,00,000 / month or multi-country expansion.',
        highlights: [
          'Full-funnel attribution across Google, Meta, LinkedIn, and YouTube',
          'Unlimited ad testing cycles & dedicated motion designer',
          'Customer Lifetime Value (LTV) cohort analysis',
          'Custom CRM pipeline feedback loop integration',
          'Direct senior media buyer access via Slack',
        ],
      },
    ],
    faq: [
      {
        question: 'Does your fee include the ad spend budget paid to Google and Meta?',
        answer:
          'No, the ad spend is paid directly by your business to the advertising platforms (Google, Meta, LinkedIn). Our fee covers campaign strategy, ad creation, targeting, daily optimization, and reporting.',
      },
      {
        question: 'What is the minimum recommended ad spend?',
        answer:
          'To generate sufficient data for algorithmic optimization, we typically recommend a minimum ad budget of ₹40,000 to ₹75,000 per month depending on your target industry.',
      },
      {
        question: 'Who writes and designs the advertisements?',
        answer:
          'Appeereo provides full in-house copywriting and graphic/video design for all ads, tailored specifically to hook your target audience.',
      },
    ],
  },
  {
    id: 'web-dev',
    slug: 'website-development',
    number: '05 / BUILD',
    category: 'web',
    categoryLabel: 'Development & Tech',
    title: 'Website Development',
    tagline: 'Ultra-fast, beautifully responsive websites engineered for authority and conversions.',
    description:
      'Give your audience a fast, responsive, easy-to-use website that turns interest into action.',
    longDescription:
      'Your website is the center of your entire digital ecosystem. We build modern, high-converting websites using cutting-edge frameworks like React, Next.js, and Tailwind CSS. Every site we build is optimized for sub-second load times, mobile responsiveness, seamless CRM integrations, and intuitive navigation.',
    features: [
      'Modern Jamstack & Serverless Architecture (Next.js, React, Tailwind CSS)',
      'Custom High-Fidelity UI/UX Prototyping in Figma',
      'Sub-Second Page Speeds & 95+ Google Lighthouse Scores',
      'Integrated Lead Capture (Google Sheets, WhatsApp, CRM APIs)',
      'Search Engine Optimization (Semantic HTML5, OpenGraph, JSON-LD)',
      'Interactive Micro-Animations & Mobile-First Gesture Design',
    ],
    deliverables: [
      'Complete Production Source Code & Deployment on Cloud Hosting',
      'Custom Figma Prototype with Full Component System',
      'Connected Lead Databases (Google Sheets & WhatsApp Webhook)',
      '1 Year of Security Updates & Technical Hosting Support',
    ],
    metrics: '< 1.2s',
    metricsLabel: 'Sub-Second Average Load Time',
    image:
      'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=800&q=80',
    ],
    iconName: 'Code2',
    ctaText: 'Build your next step',
    pricingTiers: [
      {
        name: 'Growth Landing Page',
        price: '₹40,000',
        period: 'one-time',
        description: 'Single-page high-converting direct response website with lead funnels.',
        highlights: [
          'High-converting single-page responsive layout',
          'Google Sheets & WhatsApp lead connectivity',
          'Fast hosting setup & SSL certificate',
          'Basic SEO & meta tag implementation',
          'Delivered in 7 to 10 days',
        ],
      },
      {
        name: 'Full Corporate Site',
        price: '₹85,000',
        period: 'one-time',
        description: 'Multi-page comprehensive agency/company website with dedicated service hubs.',
        isPopular: true,
        highlights: [
          'Up to 8 custom designed responsive pages',
          'Interactive lead calculators & inquiry modals',
          'Comprehensive SEO & schema markup',
          'Sub-second load speed optimization',
          'Content management integration (CMS ready)',
        ],
      },
      {
        name: 'Custom Web Platform',
        price: '₹1,50,000+',
        period: 'one-time',
        description: 'Bespoke web application with user portals, dynamic APIs, or e-commerce.',
        highlights: [
          'Custom React / Next.js web application architecture',
          'Authentication, databases & custom API integrations',
          'Payment gateway (Razorpay / Stripe) checkout flows',
          'Admin dashboard & analytics reporting',
          'Dedicated engineering lead & post-launch warranty',
        ],
      },
    ],
    faq: [
      {
        question: 'Will our website work seamlessly on mobile phones and tablets?',
        answer:
          'Absolutely. We adopt a strict mobile-first design protocol. Over 65% of your web traffic comes from smartphones, and we test across all major screen sizes and browsers.',
      },
      {
        question: 'Do you provide web hosting and domain setup?',
        answer:
          'Yes, we configure superfast cloud deployment (Cloud Run, Vercel, or AWS) with automated SSL security certificates and global CDN caching.',
      },
      {
        question: 'Can we easily update text and photos after launch?',
        answer:
          'Yes! We build modular, structured interfaces and can integrate headless content systems so your team can make updates without needing to write code.',
      },
    ],
  },
  {
    id: 'strategy',
    slug: 'content-strategy',
    number: '06 / IMPROVE',
    category: 'web',
    categoryLabel: 'Development & Tech',
    title: 'Content & Strategy',
    tagline: 'Connect audience psychology with compounding editorial engines and strategic clarity.',
    description:
      'Connect your goals, your audience, and content that moves people forward.',
    longDescription:
      'Content without distribution is invisible; distribution without compelling content is wasted spend. We build sustainable growth flywheels: conducting deep qualitative customer interviews, synthesizing market opportunities, developing thought-leadership editorial hubs, and architecting retention newsletters that compound over years.',
    features: [
      'Customer Psychology & Competitor Messaging Analysis',
      'Quarterly Editorial Calendars & Topic Authority Mapping',
      'High-Value Thought Leadership Articles, Whitepapers & Case Studies',
      'Retention Email Sequences & Lifecycle Nurture Workflows',
      'Content Repurposing Frameworks (1 master asset into 15 micro-assets)',
      'Executive Ghostwriting & LinkedIn Thought Leadership',
    ],
    deliverables: [
      'Quarterly Market Positioning & Content Strategy Blueprint',
      'Bi-Weekly Long-Form Articles & Newsletter Issues',
      'Repurposing Playbook for Social & Email Channels',
      'Audience Engagement & Subscriber Growth Analytics',
    ],
    metrics: '45%',
    metricsLabel: 'Higher Long-Term Engagement',
    image:
      'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800&q=80',
    ],
    iconName: 'Zap',
    ctaText: 'Plan with purpose',
    pricingTiers: [
      {
        name: 'Editorial Starter',
        price: '₹30,000',
        period: '/ month',
        description: 'Foundational content engine for blogs and newsletters.',
        highlights: [
          '4 long-form authority articles per month',
          'Search intent & keyword alignment',
          'Bi-weekly email newsletter dispatch',
          'Custom visual headers & graphics',
          'Monthly performance review',
        ],
      },
      {
        name: 'Authority Engine',
        price: '₹55,000',
        period: '/ month',
        description: 'Comprehensive multi-channel thought leadership for executive teams.',
        isPopular: true,
        highlights: [
          '8 long-form articles + executive ghostwriting for LinkedIn',
          'Weekly curated newsletter with custom branding',
          'Repurposing into 20+ social snippets',
          'Quarterly whitepaper / lead magnet asset',
          'Bi-weekly editorial syncs',
        ],
      },
      {
        name: 'Media House',
        price: '₹90,000',
        period: '/ month',
        description: 'Full-service brand publication takeover with podcast/video show notes.',
        highlights: [
          'Comprehensive brand journalism & customer case studies',
          'Weekly newsletter + custom interactive surveys',
          'Full editorial calendar & PR press release distribution',
          'Dedicated senior editor and lead copywriter',
          'Direct growth strategist channel',
        ],
      },
    ],
    faq: [
      {
        question: 'How do you ensure the writing sounds authentically like our brand?',
        answer:
          'Before drafting, we build a customized Tone of Voice manual analyzing your existing materials, favorite reference publications, and linguistic dos & don’ts.',
      },
      {
        question: 'Do you write for technical or niche B2B industries?',
        answer:
          'Yes. Our writers conduct rigorous primary research and technical interviews to ensure complex B2B, SaaS, healthcare, and fintech topics are accurate and persuasive.',
      },
      {
        question: 'Can content marketing replace paid ads?',
        answer:
          'Content marketing and paid advertising work best in synergy. Content establishes trust, answers objections, and captures organic search, while paid ads accelerate distribution.',
      },
    ],
  },
];

export const ALL_PORTFOLIO: PortfolioItem[] = [
  {
    id: 'apex',
    slug: 'apex-dynamics',
    title: 'Apex Dynamics',
    tagline: 'From overlooked niche vendor to recognized category benchmark.',
    client: 'Apex Dynamics Inc.',
    industry: 'B2B Enterprise SaaS',
    category: 'branding',
    image:
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80',
    ],
    metric: '+240%',
    metricLabel: 'Organic Demo Requests',
    deliverables: ['Brand Identity', 'Next.js Web App', 'Design System', 'SEO Engine'],
    challenge:
      'Apex had an enterprise-grade AI workflow platform but suffered from an outdated, generic website and low organic discoverability, losing deals to competitors with superior design presence.',
    solution:
      'Appeereo rebuilt their brand from the ground up: creating a sharp geometric visual identity, architecting an ultra-fast Next.js website with interactive product calculators, and deploying a 40-keyword topic cluster SEO strategy.',
    results: [
      '240% increase in inbound qualified demo requests within 4 months',
      'Organic search rankings in top 3 for 18 primary commercial keywords',
      'Average page load time reduced from 4.8s to 0.7s',
      'Recognized with visual excellence award in B2B Tech',
    ],
    clientQuote: {
      text: 'Appeereo delivered what three other agencies failed to do: they understood our technical product and gave us a visual presence that commands respect.',
      author: 'Marcus Vance',
      role: 'Chief Commercial Officer, Apex Dynamics',
    },
  },
  {
    id: 'luminary',
    slug: 'luminary-studio',
    title: 'Luminary Studio',
    tagline: 'Scaling direct-to-consumer lifestyle revenue with 4.8x paid social ROAS.',
    client: 'Luminary Studio Co.',
    industry: 'D2C Consumer Goods',
    category: 'growth',
    image:
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1533750349088-cd871a92f312?auto=format&fit=crop&w=800&q=80',
    ],
    metric: '4.8x',
    metricLabel: 'Verified Meta Ads ROAS',
    deliverables: ['Paid Social (Meta/TikTok)', 'Creative Direction', 'CRO Funnels', 'Klaviyo Email Flows'],
    challenge:
      'Luminary was struggling with rising customer acquisition costs (CAC) on Meta Ads, experiencing inconsistent returns and stagnant customer lifetime value.',
    solution:
      'We introduced a rapid UGC creative testing matrix with provocative 3-second video hooks, combined with tailored post-click landing pages and automated multi-step email nurture flows.',
    results: [
      'Achieved a sustained 4.8x Return on Ad Spend over 6 consecutive months',
      'Customer Acquisition Cost dropped by 38% across top-of-funnel campaigns',
      'Email marketing revenue grew to account for 31% of total monthly sales',
      'Scaled monthly ad spend profitably by 350%',
    ],
    clientQuote: {
      text: 'Their creative testing engine unlocked profitability for us. We went from being stressed about ad spend to scaling our budget with total confidence.',
      author: 'Elena Rostova',
      role: 'Founder & CEO, Luminary Studio',
    },
  },
  {
    id: 'novawave',
    slug: 'novawave-tech',
    title: 'NovaWave Tech',
    tagline: 'Translating deep fintech complexity into instant visual clarity.',
    client: 'NovaWave Global',
    industry: 'Fintech & Capital Markets',
    category: 'web',
    image:
      'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80',
    ],
    metric: '1.2M+',
    metricLabel: 'Targeted High-Intent Impressions',
    deliverables: ['Corporate Rebrand', 'High-Speed Web Platform', 'Investor Collateral', 'Search Engine Audit'],
    challenge:
      'NovaWave was launching a revolutionary institutional treasury management protocol and needed a world-class digital flagship to build credibility with hedge funds and corporate treasurers.',
    solution:
      'Designed an authoritative dark-mode aesthetic with custom SVG motion graphics, mathematical typography grids, and interactive data visualization widgets.',
    results: [
      'Over 1.2M targeted institutional impressions in the launch quarter',
      'Average website session duration exceeded 3 minutes 40 seconds',
      'Successfully closed an oversubscribed Series A funding round within 90 days',
      'Zero downtime during high-traffic global press coverage',
    ],
    clientQuote: {
      text: 'The brand identity and website Appeereo built for us gave our early-stage team the institutional credibility of a billion-dollar firm.',
      author: 'Siddharth Mehta',
      role: 'Co-Founder & CTO, NovaWave Tech',
    },
  },
  {
    id: 'solstice',
    slug: 'solstice-living',
    title: 'Solstice Living',
    tagline: 'Crafting a premium lifestyle brand that commands a 30% price premium.',
    client: 'Solstice Living Ltd.',
    industry: 'Architectural & Home Goods',
    category: 'branding',
    image:
      'https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1600132806370-bf17e65e942f?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?auto=format&fit=crop&w=800&q=80',
    ],
    metric: '94%',
    metricLabel: 'Aided Brand Recall Score',
    deliverables: ['Full Packaging System', 'E-Commerce Shopify Experience', 'Editorial Lookbook', 'PR Strategy'],
    challenge:
      'Solstice needed to enter a saturated home decor market and justify premium pricing without relying on discounts.',
    solution:
      'Engineered an understated, tactile brand identity with bespoke foil packaging, an editorial-first e-commerce journey, and an influencer gifting strategy targeted at interior designers.',
    results: [
      'Sold out initial production run in 22 days without discounting',
      '94% brand recall score in post-purchase customer surveys',
      'Featured in three leading international design publications',
      'Repeat purchase rate reached 34% within 90 days',
    ],
    clientQuote: {
      text: 'Every customer comments on the packaging and digital experience. Appeereo helped us create a true luxury lifestyle label.',
      author: 'Claire Hawthorne',
      role: 'Creative Director, Solstice Living',
    },
  },
];

export const ALL_ARTICLES: ArticleItem[] = [
  {
    id: '1',
    slug: '2026-seo-playbook-for-ambitious-brands',
    title: 'The 2026 SEO Blueprint: Why Keyword Stuffing Is Dead and Semantic Intent Rules',
    excerpt:
      'How AI search overviews and semantic clustering have transformed search engine optimization from a game of volume into a discipline of topical authority.',
    category: 'Search & SEO',
    readTime: '6 min read',
    date: 'Oct 28, 2026',
    author: 'Appeereo Growth Team',
    authorRole: 'Head of Search Strategy',
    image:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
    content: [
      'The era of publishing hundreds of thin 500-word articles to rank for arbitrary keyword permutations is officially over. With search engines adopting sophisticated neural matching and generative AI overviews, algorithms now evaluate entire domain authority clusters rather than individual pages.',
      'To build defensible organic traffic today, brands must adopt an entity-based semantic architecture. That means structuring content around comprehensive pillar hubs that exhaustively address user questions, technical nuances, and buyer comparisons.',
      'Furthermore, technical health and sub-second page performance remain the prerequisite ticket to the dance. If your website takes 4 seconds to parse JavaScript on a mobile device, your rankings will degrade regardless of your content quality.',
      'The winners of this new era are companies that view SEO not as an isolated marketing channel, but as an engineering and editorial asset that compounds enterprise enterprise value over years.',
    ],
  },
  {
    id: '2',
    slug: 'how-to-scale-paid-social-roas',
    title: 'How to Scale Paid Social to 4.8x ROAS Without Doubling Your Ad Spend',
    excerpt:
      'The exact multi-variant creative testing framework we use to identify viral hooks and eliminate wasted media budget on Meta and TikTok.',
    category: 'Paid Advertising',
    readTime: '5 min read',
    date: 'Oct 20, 2026',
    author: 'Appeereo Performance Team',
    authorRole: 'Senior Media Buyer',
    image:
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80',
    content: [
      'Most brands that fail with paid advertising blame platform algorithms or high customer acquisition costs. In reality, 85% of ad failures come down to one fundamental flaw: fatigue and lack of creative variety.',
      'On modern algorithmic ad networks, your creative IS your targeting. When you test 4 variations of the first 3 seconds (the hook), you are effectively letting the algorithm match different audience psychographics to the exact message that resonates with them.',
      'We operate on a 3-tier creative testing pipeline: sandbox testing with small budgets to find winning angles, scaling winners into primary spend campaigns, and aggressively retiring fatigued creatives before CPA creeps upward.',
      'When combined with tailored post-click landing pages that mirror the exact promise made in the ad creative, conversion rates routinely double.',
    ],
  },
  {
    id: '3',
    slug: 'why-most-brand-redesigns-fail',
    title: 'Why Most Brand Redesigns Fail to Drive Real Revenue (And How to Fix It)',
    excerpt:
      'A logo is not a brand. Discover how to align visual identity with customer psychology and clear commercial differentiation.',
    category: 'Brand & Identity',
    readTime: '7 min read',
    date: 'Oct 12, 2026',
    author: 'Appeereo Creative Team',
    authorRole: 'Design Director',
    image:
      'https://images.unsplash.com/photo-1600132806370-bf17e65e942f?auto=format&fit=crop&w=800&q=80',
    content: [
      'Countless organizations spend months and fortunes redesigning their visual identities, only to see zero impact on customer acquisition or market share. Why?',
      'Because they treat branding as aesthetic decoration rather than commercial positioning. If your new typography and logo change do not clarify why your solution is distinctly superior to the alternative, your customers simply will not care.',
      'A high-performance brand redesign begins with ruthless subtraction: what unnecessary jargon, confused offerings, or weak messaging can we strip away? What is the singular emotional truth your business delivers better than anyone else?',
      'When your brand reflects unmistakable confidence and clarity, pricing resistance vanishes and customer loyalty solidifies.',
    ],
  },
  {
    id: '4',
    slug: 'performance-first-web-architecture',
    title: 'The Performance-First Web Architecture: Why Every 100ms Matters for Conversion',
    excerpt:
      'The technical breakdown of modern Jamstack, React, and server-side rendering for brands that refuse to compromise on speed.',
    category: 'Web & Engineering',
    readTime: '4 min read',
    date: 'Sep 30, 2026',
    author: 'Appeereo Tech Lab',
    authorRole: 'Lead Web Engineer',
    image:
      'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80',
    content: [
      'Studies across millions of e-commerce and B2B sessions have consistently confirmed: every additional second of page load time reduces conversion rates by an average of 7% to 12%.',
      'Bloated legacy CMS platforms loaded down with dozens of conflicting third-party plugins cripple the browser main thread and frustrate mobile users.',
      'By adopting modern React, Next.js, and lightweight utility-first styling with Tailwind CSS, we build web experiences that render in under 1.2 seconds across cellular connections worldwide.',
      'Speed is not just an engineering metric; it is an act of respect for your customer’s attention, directly rewarding you with higher rankings, better engagement, and superior sales conversions.',
    ],
  },
];

export const ALL_REVIEWS: CompanyReview[] = [
  {
    id: 'rev-1',
    clientName: 'Marcus Vance',
    clientRole: 'Chief Commercial Officer',
    companyName: 'Apex Dynamics',
    companyIndustry: 'B2B Enterprise SaaS',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
    rating: 5,
    reviewTitle: '240% inbound demo surge in under 4 months',
    reviewText:
      'Appeereo delivered what three previous agencies failed to do: they understood our complex product and gave us an unmistakable digital presence. The website performance and semantic SEO clusters they deployed completely transformed our inbound pipeline.',
    serviceUsed: 'Web Architecture & SEO Growth',
    outcomeMetric: '+240% Demo Volume',
    verified: true,
    date: 'Verified Client • October 2026',
  },
  {
    id: 'rev-2',
    clientName: 'Elena Rostova',
    clientRole: 'Founder & CEO',
    companyName: 'Luminary Studio',
    companyIndustry: 'D2C Consumer Goods',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=300&q=80',
    rating: 5,
    reviewTitle: 'Sustained 4.8x ROAS while scaling spend 350%',
    reviewText:
      'Their creative testing engine unlocked paid social profitability for us. We went from being stressed about rising Meta CAC to scaling our budget with total predictability. Their weekly video hooks and landing pages are unmatched.',
    serviceUsed: 'Paid Advertising & Creative Sprints',
    outcomeMetric: '4.8x Meta ROAS',
    verified: true,
    date: 'Verified Client • September 2026',
  },
  {
    id: 'rev-3',
    clientName: 'Siddharth Mehta',
    clientRole: 'Co-Founder & CTO',
    companyName: 'NovaWave Tech',
    companyIndustry: 'FinTech Capital Markets',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
    rating: 5,
    reviewTitle: 'Closed an oversubscribed Series A post-launch',
    reviewText:
      'The brand identity and lightning-fast web platform Appeereo engineered gave our early-stage team the institutional credibility of a billion-dollar firm. Investors and institutional clients constantly remark on the clarity and polish.',
    serviceUsed: 'Brand Identity & Web Platform',
    outcomeMetric: '$14M Series A Closed',
    verified: true,
    date: 'Verified Client • August 2026',
  },
  {
    id: 'rev-4',
    clientName: 'Claire Hawthorne',
    clientRole: 'Creative Director',
    companyName: 'Solstice Living',
    companyIndustry: 'Luxury Architectural Decor',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80',
    rating: 5,
    reviewTitle: 'Sold out launch run with 0% discounting',
    reviewText:
      'Every single retail partner and customer comments on the packaging and digital experience. Appeereo helped us create a true luxury lifestyle label that commands premium pricing effortlessly.',
    serviceUsed: 'Brand System & Packaging Design',
    outcomeMetric: '94% Brand Recall',
    verified: true,
    date: 'Verified Client • October 2026',
  },
  {
    id: 'rev-5',
    clientName: 'Rohan Deshmukh',
    clientRole: 'VP of Growth',
    companyName: 'Quantiva Analytics',
    companyIndustry: 'AI & Data Infrastructure',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80',
    rating: 5,
    reviewTitle: 'Top 3 Google rankings for 22 primary keywords',
    reviewText:
      'Appeereo’s technical SEO and editorial authority mapping are light years ahead. They solved deep crawlability bottlenecks and built content hubs that made organic search our #1 revenue driver within 5 months.',
    serviceUsed: 'Technical SEO & Content Strategy',
    outcomeMetric: '#1 Revenue Channel',
    verified: true,
    date: 'Verified Client • July 2026',
  },
  {
    id: 'rev-6',
    clientName: 'Anya Lindqvist',
    clientRole: 'Head of Marketing',
    companyName: 'Nordic Pure Health',
    companyIndustry: 'Wellness & Nutrition',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&q=80',
    rating: 5,
    reviewTitle: 'Feels like an elite in-house growth squad',
    reviewText:
      'The agility, direct WhatsApp communication, and zero agency fluff make working with Appeereo an absolute joy. They test relentlessly, communicate clearly, and take genuine ownership of client outcomes.',
    serviceUsed: 'Social Media & Conversion Funnels',
    outcomeMetric: '3.4x Community Growth',
    verified: true,
    date: 'Verified Client • September 2026',
  },
];

export interface LandingServiceCard {
  id: string;
  title: string;
  description: string;
  iconName: 'Code2' | 'Search' | 'Share2' | 'Sparkles' | 'Palette' | 'PenTool' | 'Target';
  tag: string;
  highlights: string[];
}

export const LANDING_SERVICES: LandingServiceCard[] = [
  {
    id: 'website-development',
    title: 'Website Development',
    description:
      'High-speed, mobile-first websites and conversion-focused landing pages engineered for clean UX, SEO readiness, and rapid lead capture.',
    iconName: 'Code2',
    tag: 'Web & Conversion',
    highlights: ['Responsive UI/UX', 'Fast Core Web Vitals', 'Lead Form & CRM Sync'],
  },
  {
    id: 'seo-organic-growth',
    title: 'SEO & Organic Growth',
    description:
      'Technical site optimization, search-intent keyword architecture, and authority content built to rank higher and compound organic traffic.',
    iconName: 'Search',
    tag: 'Search Visibility',
    highlights: ['Technical & On-Page SEO', 'Keyword Strategy', 'Local & Authority Growth'],
  },
  {
    id: 'social-media-marketing',
    title: 'Social Media Marketing',
    description:
      'Platform-native content calendars, Reels strategy, and community management that turn passive scrollers into loyal brand advocates.',
    iconName: 'Share2',
    tag: 'Audience & Reach',
    highlights: ['Instagram & LinkedIn Growth', 'Reels & Short-Form', 'Consistent Brand Voice'],
  },
  {
    id: 'branding-design',
    title: 'Branding & Design',
    description:
      'Cohesive visual identity systems, brand positioning, and design guidelines that make your business unmistakable across every touchpoint.',
    iconName: 'Sparkles',
    tag: 'Brand Identity',
    highlights: ['Visual Identity Systems', 'Brand Strategy & Tone', 'Consistent Guidelines'],
  },
  {
    id: 'graphic-design',
    title: 'Graphic Design',
    description:
      'Scroll-stopping social creatives, campaign visuals, pitch decks, and marketing collateral crafted with precision and visual clarity.',
    iconName: 'Palette',
    tag: 'Visual Craft',
    highlights: ['Ad & Social Creatives', 'Campaign Collateral', 'Decks & Print Assets'],
  },
  {
    id: 'content-creation',
    title: 'Content Creation',
    description:
      'Compelling copywriting, storytelling scripts, and editorial assets designed to educate your audience, earn trust, and drive action.',
    iconName: 'PenTool',
    tag: 'Storytelling',
    highlights: ['Conversion Copywriting', 'Video & Reel Scripts', 'Editorial Storytelling'],
  },
  {
    id: 'paid-advertising',
    title: 'Paid Advertising',
    description:
      'ROI-focused Meta and Google Ads campaigns powered by sharp audience targeting, creative testing, and transparent performance tracking.',
    iconName: 'Target',
    tag: 'Performance Ads',
    highlights: ['Meta & Google Campaigns', 'Creative A/B Testing', 'ROAS Optimization'],
  },
];

export interface PlaceholderReviewItem {
  id: string;
  customerName: string;
  roleAndCompany: string;
  initials: string;
  rating: number;
  serviceTag: string;
  reviewText: string;
  isPlaceholder: true;
}

/**
 * Editable placeholder testimonials — replace these entries with real verified client reviews when ready.
 */
export const PLACEHOLDER_REVIEWS: PlaceholderReviewItem[] = [
  {
    id: 'placeholder-1',
    customerName: 'Client Name 01 (Placeholder)',
    roleAndCompany: 'Founder, Sample Brand Co.',
    initials: 'C1',
    rating: 5,
    serviceTag: 'Website Development & SEO',
    reviewText:
      '[Editable Placeholder Review] Add your verified client quote here describing how Appeereo improved website speed, search visibility, and inbound enquiries.',
    isPlaceholder: true,
  },
  {
    id: 'placeholder-2',
    customerName: 'Client Name 02 (Placeholder)',
    roleAndCompany: 'Marketing Lead, Sample Studio',
    initials: 'C2',
    rating: 5,
    serviceTag: 'Social Media & Branding',
    reviewText:
      '[Editable Placeholder Review] Add authentic customer feedback highlighting creative consistency, visual branding impact, and social engagement growth.',
    isPlaceholder: true,
  },
  {
    id: 'placeholder-3',
    customerName: 'Client Name 03 (Placeholder)',
    roleAndCompany: 'Director, Sample Commerce',
    initials: 'C3',
    rating: 5,
    serviceTag: 'Paid Advertising',
    reviewText:
      '[Editable Placeholder Review] Replace this sample testimonial with verified client results from Google or Meta advertising campaigns.',
    isPlaceholder: true,
  },
  {
    id: 'placeholder-4',
    customerName: 'Client Name 04 (Placeholder)',
    roleAndCompany: 'Co-Founder, Sample Venture',
    initials: 'C4',
    rating: 5,
    serviceTag: 'Content Creation & Graphic Design',
    reviewText:
      '[Editable Placeholder Review] Insert real client praise covering campaign creatives, communication speed, and brand storytelling.',
    isPlaceholder: true,
  },
];

export interface InstagramPostItem {
  id: string;
  title: string;
  caption: string;
  category: string;
  image: string;
  alt: string;
  likes: string;
  postUrl: string;
}

/**
 * Editable Instagram Feed items — update image URLs, captions, and post links with actual @appeereo posts anytime.
 */
export const INSTAGRAM_POSTS: InstagramPostItem[] = [
  {
    id: 'ig-1',
    title: 'Brand Identity Systems',
    caption: 'Crafting cohesive visual identities built to stand out in crowded digital feeds.',
    category: 'Branding',
    image:
      'https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=800&q=80',
    alt: 'Creative brand identity and color palette design showcase for Appeereo Marketing',
    likes: 'Creative Showcase',
    postUrl: 'https://www.instagram.com/appeereo/?hl=en',
  },
  {
    id: 'ig-2',
    title: 'High-Converting Web UX',
    caption: 'Speed, clarity, and mobile responsiveness — the foundation of every digital brand.',
    category: 'Web Design',
    image:
      'https://images.unsplash.com/photo-1547658719-da2b51169166?auto=format&fit=crop&w=800&q=80',
    alt: 'Modern responsive website interface design on laptop screen',
    likes: 'Web Craft',
    postUrl: 'https://www.instagram.com/appeereo/?hl=en',
  },
  {
    id: 'ig-3',
    title: 'Social Creative Sprints',
    caption: 'Scroll-stopping Reels, carousels, and campaign visuals engineered for audience recall.',
    category: 'Social Media',
    image:
      'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=800&q=80',
    alt: 'Creative studio video editing and social media Reels production',
    likes: 'Social Studio',
    postUrl: 'https://www.instagram.com/appeereo/?hl=en',
  },
  {
    id: 'ig-4',
    title: 'SEO & Search Strategy',
    caption: 'Turning high-intent search queries into consistent, compounding organic traffic.',
    category: 'SEO Growth',
    image:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
    alt: 'Digital marketing analytics dashboard showing organic search growth',
    likes: 'Search Insights',
    postUrl: 'https://www.instagram.com/appeereo/?hl=en',
  },
  {
    id: 'ig-5',
    title: 'Inside the Creative Lab',
    caption: 'Where creative minds meet digital innovation — strategy sessions at Appeereo.',
    category: 'Agency Culture',
    image:
      'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80',
    alt: 'Appeereo Marketing creative agency team collaborating on campaign strategy',
    likes: 'Behind the Scenes',
    postUrl: 'https://www.instagram.com/appeereo/?hl=en',
  },
  {
    id: 'ig-6',
    title: 'Performance Ad Creatives',
    caption: 'Pairing bold design hooks with measurable paid media testing for sharper ROI.',
    category: 'Paid Ads',
    image:
      'https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=800&q=80',
    alt: 'Performance marketing team reviewing digital advertising results',
    likes: 'Ad Strategy',
    postUrl: 'https://www.instagram.com/appeereo/?hl=en',
  },
];


