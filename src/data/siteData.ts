import { ServiceItem, PortfolioItem, ArticleItem, CompanyReview } from '../types.ts';

export const ALL_SERVICES: ServiceItem[] = [
  {
    id: 'seo',
    slug: 'seo',
    number: '01 / DISCOVER',
    category: 'search',
    categoryLabel: 'Search & Performance',
    title: 'Search Engine Optimisation',
    tagline: 'Improve your website',
    description:
      'Enhance your search engine presence and ensure your business reaches the correct people by utilising our expert SEO service. Using specialist techniques, keyword analysis and high-quality content along with smart search engine optimisation we assist businesses to both attract and increase relevant visitors to their sites and boost search engine positions to drive business growth.',
    longDescription:
      'Appeereo Marketing offers expert search engine optimisation (SEO) services to help boost your website’s search engine rankings and successfully attract potential customers to your business. Our SEO services utilise both on and off-site techniques and include keyword research and content to enhance your online profile.\n\nWhether you are starting up, operating a small business or are a larger organisation – we assist you to effectively promote your business and further develop your online profile.',
    features: [
      'Keyword and search analysis',
      'Technical and website optimisation',
      'On and off-site SEO',
      'Local SEO',
      'Website content',
      'Performance analysis',
      'Long-term organic development',
    ],
    subServices: [
      {
        title: 'Technical SEO',
        description:
          'We analyse and enhance your website to ensure that search engines can easily recognise and access your site. Our technical SEO services also optimise sites for mobile devices and optimise loading speeds.',
      },
      {
        title: 'Keyword research',
        description:
          'We analyse which key terms relate to your business and products and identify high-intent keywords which can effectively attract suitable customers to your website. Our keyword research provides valuable insights relating to searchers’ intentions and appropriate keywords.',
      },
      {
        title: 'On-site SEO',
        description:
          'To enhance web pages we optimise titles, headers and links and optimise images – also incorporating suitable keywords. This helps to increase the relevance of web pages and enhance customer experience.',
      },
      {
        title: 'Off-site SEO & links',
        description:
          'To enhance your website’s reputation we identify and implement effective ways to obtain ‘backlinks’ and undertake further online initiatives to promote your business. Our off-site SEO services assist to further enhance your website’s search engine profile.',
      },
      {
        title: 'Local SEO',
        description:
          'We assist businesses to boost their local search engine profiles by identifying suitable localised keywords and optimising Google Business information. We also ensure that business details are correctly presented across multiple online locations and produce localised information to further enhance local search profiles.',
      },
      {
        title: 'SEO content',
        description:
          'We produce and optimise content for websites to address customers’ queries and support your business’ organic development programme.',
      },
      {
        title: 'SEO analysis',
        description:
          'We analyse your website to assess how well it is optimised and identify areas for further enhancement. We also track key information to help further improve your site.',
      },
    ],
    processTitle: 'Our Process',
    processDescription:
      'Initially, we analyse your website and perform keyword research to formulate an effective SEO programme comprising technical, content and authority enhancement components. Throughout, we analyse and adjust our programme to best meet your business’ needs.',
    whyTitle: 'Why Appeereo?',
    whySubtitle: 'Our SEO services include:',
    ctaBanner: {
      title: 'Boost your Google presence',
      description:
        'Enhance your website to effectively attract suitable customers and further develop your business using our SEO services from Appeereo Marketing.',
    },
    deliverables: [
      'Full Technical Diagnostic Document (100+ checkpoints)',
      'Quarterly Content Roadmap with Exact Search Intent Prompts',
      'Schema.org Rich Snippet & Structured Data Implementation',
      'Monthly Real-Time Organic Growth Reporting & Video Walkthrough',
    ],
    metrics: '+310%',
    metricsLabel: 'average organic ‘pipeline’ growth',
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
        question: 'What is SEO?',
        answer:
          'Search Engine Optimisation (SEO) is used to enhance a website’s position within search engine results. This is achieved by optimising websites using a variety of methods including technical enhancements, content and keywords together with enhancing a website’s authority.',
      },
      {
        question: 'How long will it take to see results from SEO?',
        answer:
          'As mentioned above, SEO is a long-term exercise. Timescales for seeing positive results will depend on many factors including your website, level of competition and sector along with the specific SEO programme undertaken.',
      },
      {
        question: 'Do you offer local SEO?',
        answer:
          'Yes. We offer local SEO services to help businesses boost their local search engine profiles and effectively engage customers in specific geographical areas.',
      },
      {
        question: 'Can SEO help to produce new business?',
        answer:
          'Yes. Effectively planned SEO programmes can help to attract customers who are actively searching for particular goods and/or services – providing great scope to generate new business enquiries and sales.',
      },
      {
        question: 'Do you undertake SEO analyses?',
        answer:
          'Yes. We analyse a range of aspects relating to your website including technical SEO, web pages and content as well as keywords to help identify areas for further enhancement.',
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
    tagline: 'Develop your brand',
    description:
      'Establish a distinctive brand and engage a dedicated following using innovative social media marketing. We produce highly engaging content specifically for key social media platforms which attracts attention and facilitates interaction – supporting businesses to effectively engage with their customers.',
    longDescription:
      'Social media allows businesses to engage with customers and establish strong customer relationships. Appeereo Marketing provides expert social media marketing services to help to enhance brand recognition and engage customers effectively – whilst maintaining a cohesive online presence.\n\nWe support businesses to effectively communicate via a variety of social media channels including Instagram and Facebook.',
    features: [
      'Social media programmes',
      'Instagram and Facebook',
      'Social media management',
      'Social media posts and video (reels)',
      'Social media content organisation',
      'Customer engagement',
      'Social media analysis',
      'Brand related content',
    ],
    subServices: [
      {
        title: 'Social media strategy',
        description:
          'Based on your business, customers and marketing aims we devise appropriate social media programmes and identify suitable social media channels to support your marketing efforts.',
      },
      {
        title: 'Instagram',
        description:
          'We support businesses to establish and develop their presence on Instagram. Using creative content and optimised profiles we devise strategies to effectively raise brand awareness and engage customers.',
      },
      {
        title: 'Facebook',
        description:
          'We assist businesses to effectively establish and develop their presence on Facebook using brand-related content and targeted posts to promote products, services and offers.',
      },
      {
        title: 'Social media management',
        description:
          'We manage your social media presence to effectively post and update information, engage with customers and analyse social media performance.',
      },
      {
        title: 'Content',
        description:
          'We produce a variety of engaging social media content such as graphics, adverts, video (reels) and brand related material to effectively convey your business’ message.',
      },
      {
        title: 'Calendar & Planning',
        description:
          'We devise monthly social media ‘content calendars’ to help to effectively organise posts and co-ordinate them with specific marketing initiatives, offers and business activity.',
      },
      {
        title: 'Analysis',
        description:
          'We analyse key information relating to social media posts including reach, engagement and number of views – to assess how effectively posts are performing and to identify areas for further improvement.',
      },
    ],
    processTitle: 'Our Process',
    processDescription:
      'After analysing your business, customers, competitors and marketing aims we devise suitable social media programmes and produce appropriate social media content. We then organise posts and analyse performance to continually enhance your social media presence.',
    whyTitle: 'Why Appeereo?',
    whySubtitle: 'Our services include:',
    ctaBanner: {
      title: 'Engage customers',
      description:
        'Effectively engage customers and enhance your business’ online profile using our expert social media marketing services at Appeereo Marketing.',
    },
    deliverables: [
      'Monthly Content Calendar with Video Scripts & Storyboards',
      'Full Asset Pack (Reels, Carousels, Static Graphics, Stories)',
      'Active Daily Community Engagement & Moderation',
      'Quarterly Creative Retrospective & Viral Hook Library',
    ],
    metrics: '3.4x',
    metricsLabel: 'boost in social media engagement',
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
        question: 'What is social media marketing?',
        answer:
          'Social media marketing is used to promote a business, and to communicate with and engage customers using social media channels such as Instagram and Facebook.',
      },
      {
        question: 'Which social media channels do you support?',
        answer:
          'We identify and support the most appropriate social media channels for your business and customers – including both Instagram and Facebook.',
      },
      {
        question: 'Do you produce social media posts and video (reels)?',
        answer:
          'Yes. We produce social media graphics, posts and video (reels) that support your brand.',
      },
      {
        question: 'How frequently should businesses post on social media?',
        answer:
          'This will vary depending on your customers, chosen social media channels and marketing programme – however maintaining a regular posting programme and ensuring high-quality posts is important.',
      },
      {
        question: 'Can social media marketing help to develop my business?',
        answer:
          'Yes. Effectively utilising social media can help to enhance brand awareness and engage customers – and provide great potential to engage new customers and develop new business.',
      },
    ],
  },
  {
    id: 'branding',
    slug: 'branding',
    number: '03 / DEFINE',
    category: 'creative',
    categoryLabel: 'Creative & Social',
    title: 'Branding',
    tagline: 'Developing a recognisable brand',
    description:
      'Develop a unique brand with well-defined messaging and a distinctive perspective to help your business to stand out and effectively convey its position. Our branding and design services provide businesses with these vital tools to successfully establish and maintain a strong online presence.',
    longDescription:
      'A brand encompasses many aspects relating to a business – both its ‘look’ and ‘feel’. Appeereo Marketing offer a range of branding and design services to help businesses to effectively develop and promote their brand – both online and off.\n\nBrand strategy, logos, brand and style guides — we assist businesses to effectively develop their brands and convey key messages.',
    features: [
      'Brand strategy',
      'Logos',
      'Brand colours and fonts',
      'Style guides',
      'Brand positioning',
      'Marketing',
      'Brand re-design and re-branding',
    ],
    subServices: [
      {
        title: 'Brand Strategy',
        description:
          'We help to define a business’ brand – including its positioning, key attributes and ideal customer base – to underpin effective marketing practice and enhance brand recognition.',
      },
      {
        title: 'Logo',
        description:
          'We produce eye-catching and professional logos which encapsulate a business’ brand and reflect its key attributes.',
      },
      {
        title: 'Brand design',
        description:
          'We design brand ‘style’ incorporating appropriate colours, fonts and graphics to produce a recognised brand ‘look’.',
      },
      {
        title: 'Brand style guide',
        description:
          'We produce brand style guides detailing how a business’ brand (logo, colours and fonts) should be utilised.',
      },
      {
        title: 'Brand Positioning',
        description:
          'We advise on how best to present a business within its sector and how to effectively convey its offering to the appropriate customers.',
      },
      {
        title: 'Marketing',
        description:
          'We design a variety of business related marketing items – including presentations, brochures, cards and stationery as well as marketing graphics.',
      },
      {
        title: 'Rebrand / Brand Refresh',
        description:
          'We assist businesses to re-design and re-position their brand to reflect new business aims, customer requirements and/or market positioning.',
      },
    ],
    processTitle: 'How we work',
    processDescription:
      'Firstly, we analyse a business’ area of operation, customers and aspirations. Then we formulate ideas and design appropriate brand components to support a coherent and effective brand which can be used across a business’ web site and marketing.',
    whyTitle: 'Why choose us',
    whySubtitle: 'We offer:',
    ctaBanner: {
      title: 'Develop a recognisable brand',
      description:
        'Use our services to create a distinctive brand and convey valuable information to help customers recognise and engage with your business.',
    },
    deliverables: [
      'Comprehensive Brand Guideline Book (PDF & Figma)',
      'Full Vector Asset Suite (SVG, AI, EPS, PNG, WebP)',
      'Custom Presentation Pitch Deck Template',
      'Social Media Style Kit & Header Templates',
    ],
    metrics: '100%',
    metricsLabel: 'bespoke brand',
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
        question: 'What is brand identity?',
        answer:
          'Brand identity comprises all the visual and verbal components used to represent a business including its logo, colour scheme, fonts and brand ‘voice’.',
      },
      {
        question: 'Why is brand important?',
        answer:
          'Businesses use brand to help customers recognise them, convey their ‘personality’ and add credibility to their business. Brands also allow businesses to provide customers with a consistent experience.',
      },
      {
        question: 'Do you produce logos?',
        answer:
          'Yes. We produce professional logos to represent a business and reflect its brand.',
      },
      {
        question: 'What are brand style guides?',
        answer:
          'Brand style guides provide guidance on how to utilise a brand’s logo, colours and fonts.',
      },
      {
        question: 'Can you re-design a brand?',
        answer:
          'Yes. We offer brand re-design and re-branding services to assist businesses to re-develop their brands.',
      },
    ],
  },
  {
    id: 'paid-ads',
    slug: 'paid-advertising',
    number: '04 / CONVERT',
    category: 'search',
    categoryLabel: 'Search & Performance',
    title: 'Paid Advertising',
    tagline: 'Attract suitable customers',
    description:
      'Showcasing your most valuable products and services to suitable, high-intent customers – we utilise market and customer analysis, creative and advertising optimisation together with performance analysis to help businesses effectively reach potential customers and optimise their advertising expenditure.',
    longDescription:
      'Whilst simply placing adverts may help to bring customers to your business, at Appeereo Marketing we provide expert paid advertising and performance marketing services to help businesses effectively reach suitable customers and promote their business to generate new business leads and sales opportunities.\n\nAmongst other services, we devise suitable advertising programmes to target relevant customers using Google Ads and Meta Ads and analyse customer responses to optimise advertising effectiveness and drive customers to take desired actions such as making enquiries and purchasing.',
    features: [
      'Google Ads',
      'Facebook and Instagram',
      'Meta Ads',
      'PPC',
      'Keyword and customer analysis',
      'Lead generation',
      'Advertising',
      'Conversion analysis',
    ],
    subServices: [
      {
        title: 'Google Ads',
        description:
          'We devise and manage Google Ads to help businesses to effectively reach customers searching for relevant goods and services. Our services include analysing keywords, devising advertising, and optimising advertising programmes.',
      },
      {
        title: 'Meta Ads',
        description:
          'We manage advertising programmes on both Facebook and Instagram (via Meta Ads) and devise targeted programmes to promote products, services and brand awareness.',
      },
      {
        title: 'PPC',
        description:
          'Our pay-per-click advertising services involve analysing and devising advertising programmes together with setting advertising budgets. We then optimise advertising to effectively achieve your business’ aims.',
      },
      {
        title: 'Social Media Advertising',
        description:
          'We devise effective advertising programmes to help businesses to effectively engage suitable customers using interesting advertising and targeted programmes.',
      },
      {
        title: 'Lead generation',
        description:
          'We devise advertising programmes to attract suitable customers and prompt them to make business enquiries – using appropriate messages and specially designed landing pages together with suitable actions to encourage customers to respond.',
      },
      {
        title: 'Remarketing',
        description:
          'We help businesses to re-engage customers who have previously engaged with their website, advertisements and/or online information by devising appropriate remarketing programmes.',
      },
      {
        title: 'Conversion tracking',
        description:
          'We analyse advertising programmes using suitable tracking information to help to recognise areas where we can further enhance advertising effectiveness and drive customers to take desired actions such as making enquiries and purchasing.',
      },
    ],
    processTitle: 'Our Process',
    processDescription:
      'Initially, we analyse your business, customers and market to formulate an appropriate advertising programme. We then analyse suitable keywords and customers, devise advertising and implement advertising programmes. Throughout we analyse advertising programmes to recognise areas for further enhancement and ensure that advertising works effectively to further achieve your business’ aims.',
    whyTitle: 'Why Appeereo?',
    whySubtitle: 'Our Paid Advertising Services include:',
    ctaBanner: {
      title: 'Bring customers to your business',
      description:
        'Use our expert paid advertising services to effectively reach suitable customers and promote your business to further support your business’ development.',
    },
    deliverables: [
      'Custom Analytics & Attribution Dashboard (Looker Studio / Live Link)',
      'Bi-Weekly Creative Refresh Pack (Copy, Visuals, Video Cuts)',
      'Negative Keyword Scrubbing & Audience Exclusion Tuning',
      'Landing Page Conversion Rate Optimization (CRO) Feedback',
    ],
    metrics: '4.2x',
    metricsLabel: 'average ad Return On Advertising Spend (ROAS)',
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
        question: 'What is paid advertising?',
        answer:
          'Paid advertising is used to promote a business, product or service by placing ads on online services such as Google, Facebook and Instagram.',
      },
      {
        question: 'What is PPC advertising?',
        answer:
          'Pay-per-click (PPC) advertising is where businesses pay for customers to click on their ads.',
      },
      {
        question: 'Do you manage Google Ads?',
        answer:
          'Yes. We provide Google Ads services including programme development, keyword analysis, ad creation and programme optimisation.',
      },
      {
        question: 'Do you run Facebook and Instagram advertising?',
        answer:
          'Yes. We provide Meta Ads services to help businesses to effectively promote products and services on both Facebook and Instagram.',
      },
      {
        question: 'Can paid advertising help to generate new business?',
        answer:
          'Yes. Appropriately targeted paid advertising, combined with suitable advertising messages, landing pages and optimised advertising programmes can help to effectively reach suitable customers and generate new business enquiry and sales opportunities.',
      },
      {
        question: 'How much should I spend on advertising?',
        answer:
          'This will depend on a number of factors including your business sector, customers, level of competition and resources – however we can help to determine appropriate expenditure levels to support your advertising programme in line with your business’ needs.',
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
    tagline: 'Developing an effective website',
    description:
      'Provide your customers with a quick-to-load, easy to use website to further establish and enhance your business’ online presence and convert visitors into customers. Our website services centre around providing excellent user experience, mobile compatibility and effective communication.',
    longDescription:
      'Apart from being an online ‘front door’ for your business, websites play a key role in supporting business development. Appeereo Marketing provides expert website development services to create contemporary, easy-to-use and search engine optimised websites.\n\nWe develop a wide range of websites including business, WordPress and e-commerce (Shopify) sites and specialised landing pages to effectively present your business and encourage customers to engage with you.',
    features: [
      'Contemporary and professional websites',
      'Responsive websites',
      'Both WordPress and Shopify websites',
      'Search engine optimised websites',
      'Easy-to-use websites',
      'Business related landing pages',
      'Customised websites',
      'Website re-design and support',
    ],
    subServices: [
      {
        title: 'Business websites',
        description:
          'We develop business websites to present your brand and services and facilitate customer engagement with your business.',
      },
      {
        title: 'WordPress websites',
        description:
          'We develop bespoke WordPress websites to provide businesses with versatile and easy-to-manage websites tailored to their specific needs and brand.',
      },
      {
        title: 'Shopify websites',
        description:
          'We develop e-commerce websites to display and sell products and provide customers with an effective online shopping facility.',
      },
      {
        title: 'E-commerce websites',
        description:
          'We develop online sites to effectively present products and provide customers with easy-to-use shopping facilities.',
      },
      {
        title: 'Landing pages',
        description:
          'We develop specialised landing pages to support a variety of business initiatives including product launches, generating new business and promoting services. Each landing page is developed around a key theme and appropriate action to encourage customers to engage.',
      },
      {
        title: 'Responsive websites',
        description:
          'We develop websites to be compatible with computers, tablets and smart phones to ensure customers can effectively engage with your site regardless of the device they use.',
      },
      {
        title: 'Website re-design and support',
        description:
          'We enhance existing websites by re-designing and re-organising them, as well as providing continuing website support to maintain a professional and well-functioning online presence for your business.',
      },
    ],
    processTitle: 'Our Process',
    processDescription:
      'Understanding your business and customers, we then define a website development plan. Websites are then developed and optimised for different devices and finally tested prior to going live. Throughout, we work to ensure that websites are both attractive and effectively support your business.',
    whyTitle: 'Why Appeereo?',
    whySubtitle: 'Our Website Development Services provide:',
    ctaBanner: {
      title: 'Develop your business',
      description:
        'Establish a professional and easy-to-use website to effectively represent your business with the assistance of Appeereo Marketing.',
    },
    deliverables: [
      'Complete Production Source Code & Deployment on Cloud Hosting',
      'Custom Figma Prototype with Full Component System',
      'Connected Lead Databases (Google Sheets & WhatsApp Webhook)',
      '1 Year of Security Updates & Technical Hosting Support',
    ],
    metrics: '< 1.2s',
    metricsLabel: 'average load time',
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
        question: 'Why do I need a business website?',
        answer:
          'A well-designed business website helps to present your business effectively, establish your business’ reputation and provide customers with convenient access to key business information.',
      },
      {
        question: 'Do you develop WordPress websites?',
        answer:
          'Yes. We provide WordPress website development services for businesses requiring a versatile and easy to use website.',
      },
      {
        question: 'Do you develop Shopify websites?',
        answer:
          'Yes. We develop Shopify websites to help businesses display and sell products.',
      },
      {
        question: 'Will my website work on mobile phones?',
        answer:
          'Yes. We ensure websites are ‘responsive’ and will therefore work effectively on both computer and mobile phone devices.',
      },
      {
        question: 'Do you re-design websites?',
        answer:
          'Yes. We can enhance existing websites by re-designing and re-organising them as well as optimising them to improve customer engagement.',
      },
    ],
  },
  {
    id: 'strategy',
    slug: 'content-strategy',
    number: '06 / IMPROVE',
    category: 'web',
    categoryLabel: 'Development & Tech',
    title: 'Content',
    tagline: 'Effective content to engage customers',
    description:
      'Link your business objectives with your customers and effective content to drive progression. Our content services provide well-crafted, informative and search optimised content to effectively convey your brand and support your search engine presence – engaging your customers and driving business progress.',
    longDescription:
      'Content is key to conveying information about businesses and engaging potential customers. Appeereo Marketing offer content production services to assist businesses to produce suitable and brand-related content to support their digital marketing.\n\nWe produce a variety of content including SEO-optimised content, website content, social media content and Video Content – to help turn business ideas into relevant and effective content.',
    features: [
      'Website content',
      'Search optimised content',
      'Blog posts',
      'Social media posts',
      'Video and reel ideas and scripts',
      'Marketing information',
      'Content strategy',
      'Consistent brand information',
    ],
    subServices: [
      {
        title: 'Website content',
        description:
          'We produce professional content for key areas of a business’ website such as home, about and service pages together with landing pages.',
      },
      {
        title: 'SEO content',
        description:
          'We produce search optimised content incorporating suitable keywords and well-structured headings to help improve a business’ search engine presence.',
      },
      {
        title: 'Blog',
        description:
          'We produce informative and interesting blog posts to address customer queries and convey relevant business and sector information to support content marketing.',
      },
      {
        title: 'Social media',
        description:
          'We devise creative social media posts, promotions and content for use on social media.',
      },
      {
        title: 'Video & Reels',
        description:
          'We help to devise ideas and scripts for short videos and social media ‘reels’ for sites such as Instagram and Facebook.',
      },
      {
        title: 'Marketing',
        description:
          'We produce compelling marketing information to support business advertising, promotions, products and general business communications.',
      },
      {
        title: 'Content strategy',
        description:
          'We devise a well-structured content strategy to co-ordinate content and communication themes, as well as deciding when to publish content – to support business aims.',
      },
    ],
    processTitle: 'How we work',
    processDescription:
      'We analyse key aspects of a business including its customers and marketing aims, before researching and formulating suitable content. We then produce and further develop content to ensure it is in line with a business’ brand.',
    whyTitle: 'Why choose us',
    whySubtitle: 'We provide:',
    ctaBanner: {
      title: 'Turn ideas into effective content',
      description:
        'Use our services to effectively convey your business information and engage customers.',
    },
    deliverables: [
      'Quarterly Market Positioning & Content Strategy Blueprint',
      'Bi-Weekly Long-Form Articles & Newsletter Issues',
      'Repurposing Playbook for Social & Email Channels',
      'Audience Engagement & Subscriber Growth Analytics',
    ],
    metrics: '45%',
    metricsLabel: 'increased long Term Engagement',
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
        question: 'What is content production?',
        answer:
          'Content production involves producing a variety of information – textual, graphical and video – to both promote businesses and engage customers.',
      },
      {
        question: 'Do you provide SEO content?',
        answer:
          'Yes. We produce search optimised content for both websites and blogs incorporating suitable keywords.',
      },
      {
        question: 'Can you produce website content?',
        answer:
          'Yes. We produce website content for a wide range of areas including home, service and about pages together with landing pages.',
      },
      {
        question: 'Do you produce social media content?',
        answer:
          'Yes. We devise social media posts, promotional information and short video ideas for use on social media sites.',
      },
      {
        question: 'Why is content marketing important?',
        answer:
          'Businesses use content marketing to convey helpful information, demonstrate their knowledge and engage with customers to complement and enhance their marketing practice.',
      },
    ],
  },
  {
    id: 'graphic-design',
    slug: 'graphic-design',
    number: '07 / DESIGN',
    category: 'creative',
    categoryLabel: 'Creative & Visuals',
    title: 'Graphic Design',
    tagline: 'Creative and effective brand graphics',
    description:
      'Well-designed graphics effectively convey key messages and enhance brand recognition. Appeereo Marketing offer graphic design services to help businesses to effectively convey key messages using attractive and cohesive graphics.',
    longDescription:
      'Well-designed graphics effectively convey key messages and enhance brand recognition. Appeereo Marketing offer graphic design services to help businesses to effectively convey key messages using attractive and cohesive graphics.\n\nWe produce a wide range of graphics including social media graphics, advertising graphics, posters, brochures and other graphics to support both brand and marketing activity.',
    features: [
      'Professional graphics',
      'Consistent brand graphics',
      'Social media graphics',
      'Online advertising graphics',
      'Posters, banners & flyers',
      'Brochures and cards',
      'Customised marketing graphics',
      'Online graphics',
    ],
    deliverables: [
      'Social Media Post & Story Graphic Templates',
      'Ad Campaign Creative Pack (Multi-Format Static & Carousel Assets)',
      'Print-Ready Posters, Banners, Flyers & Brochures',
      'Editable Source Files & Brand-Compliant Asset Library',
    ],
    subServices: [
      {
        title: 'Social media',
        description:
          'We design a variety of social media graphics, including posts and stories to support marketing activity on sites such as Instagram and Facebook.',
      },
      {
        title: 'Advertising',
        description:
          'We design attractive advertising graphics to support online marketing, special offers, new products and brand promotion.',
      },
      {
        title: 'Posters & Banners',
        description:
          'We design professional quality posters and banners for business, event and marketing related purposes.',
      },
      {
        title: 'Brochures & Cards',
        description:
          'We design brochures and business cards to effectively convey business, products and service information.',
      },
      {
        title: 'Infographics',
        description:
          'We convert information and key points – and even complex information – into easy-to-understand and shareable infographics.',
      },
      {
        title: 'Marketing',
        description:
          'We design a range of branded marketing graphics including presentations and online banners to support business marketing activity.',
      },
    ],
    processTitle: 'How we work',
    processDescription:
      'After analysing key aspects relating to a business including key messages, customers and brand, we devise creative ideas and select appropriate graphics to produce high-quality graphics which effectively convey key business messages.',
    whyTitle: 'Why choose us',
    whySubtitle: 'We deliver:',
    ctaBanner: {
      title: 'Make every graphic effective',
      description:
        'Effectively convey key business messages using professionally produced graphics provided by Appeereo Marketing.',
    },
    metrics: '100%',
    metricsLabel: 'Brand-Consistent Visuals',
    image:
      'https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?auto=format&fit=crop&w=800&q=80',
    ],
    iconName: 'Palette',
    ctaText: 'Elevate your visuals',
    pricingTiers: [
      {
        name: 'Social Graphics Pack',
        price: '₹20,000',
        period: '/ month',
        description: 'Consistent branded visuals for social media posts, stories, and promotions.',
        highlights: [
          '15 custom social media graphics & carousels / month',
          'Story & highlight cover templates',
          'Brand colour & typography compliance',
          'Fast 48-hour revision turnaround',
        ],
      },
      {
        name: 'Campaign Creative Suite',
        price: '₹40,000',
        period: '/ month',
        description: 'Full graphic support for paid ads, social media, and marketing collateral.',
        isPopular: true,
        highlights: [
          '30+ social, ad & banner creatives / month',
          'Multi-variant ad creative testing formats',
          'Infographics & pitch deck slide design',
          'Print-ready brochures, posters & flyers',
          'Dedicated senior graphic designer',
        ],
      },
      {
        name: 'Full Brand Collateral',
        price: '₹65,000',
        period: '/ project',
        description: 'Complete custom marketing & print graphic suite for launches and events.',
        highlights: [
          'Brochures, business cards & event banners',
          'Custom packaging & promotional merchandise graphics',
          'Presentation deck & infographic suite',
          'Full editable source files included',
        ],
      },
    ],
    faq: [
      {
        question: 'What is graphic design?',
        answer:
          'Graphic design is the production of visual material to convey information and promote businesses – using text, images and graphical components.',
      },
      {
        question: 'Do you design social media graphics?',
        answer:
          'Yes. We produce branded graphics for social media sites such as Instagram and Facebook.',
      },
      {
        question: 'Can you design advertising graphics?',
        answer:
          'Yes. We design online advertising graphics to support business promotions, products and services as well as brand promotion.',
      },
      {
        question: 'Do you design brochures and cards?',
        answer:
          'Yes. We produce professional brochures and cards to convey business, product and service information together with promotional information.',
      },
      {
        question: 'Can you adhere to my brand style?',
        answer:
          'Yes. We can produce graphics compliant with a business’ existing brand (for example, its logo, colours and fonts).',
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
    reviewTitle: '240% increase in demos in <4 months',
    reviewText:
      'Appeereo did what three other agencies could not – they understood our complex offering and provided us with a highly visible online presence. They also implemented highly effective website and semantic SEO services which transformed our business’ ability to attract prospective clients.',
    serviceUsed: 'Web Architecture & SEO Growth',
    outcomeMetric: '+240% Demos',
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
    reviewTitle: 'Maintained 4.8x ROAS while increasing Ad Spend by 350%',
    reviewText:
      'Appeereo assisted us to develop a test facility to enhance the profitability of our social media advertising. Their highly effective methods for managing Meta ads, analysing customer acquisition costs and producing weekly social media videos as well as optimising web pages supported us to successfully scale our business.',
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
    reviewTitle: 'Closed an oversubscribed Series A following launch',
    reviewText:
      'Appeereo assisted us to establish a strong brand and a professional, quickly accessible website. As a result, we were able to confidently present our business vision and gain the much-needed business authority to do so.',
    serviceUsed: 'Brand Identity & Web Platform',
    outcomeMetric: '$14M Series A closed',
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


