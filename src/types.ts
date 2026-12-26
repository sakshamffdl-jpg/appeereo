export interface LeadData {
  name: string;
  email: string;
  mobile: string;
  service: string;
  budget?: string;
  website?: string;
  websiteUrl?: string;
  message: string;
  source: string;
  timestamp?: string;
}

export interface ServiceItem {
  id: string;
  slug: string;
  number: string;
  category: 'search' | 'creative' | 'web';
  categoryLabel: string;
  title: string;
  tagline: string;
  description: string;
  longDescription: string;
  features: string[];
  deliverables: string[];
  metrics: string;
  metricsLabel: string;
  image: string;
  galleryImages: string[];
  iconName: string;
  ctaText: string;
  subServices?: {
    title: string;
    description: string;
  }[];
  processTitle?: string;
  processDescription?: string;
  whyTitle?: string;
  whySubtitle?: string;
  ctaBanner?: {
    title: string;
    description: string;
  };
  pricingTiers: {
    name: string;
    price: string;
    period: string;
    description: string;
    highlights: string[];
    isPopular?: boolean;
  }[];
  faq: {
    question: string;
    answer: string;
  }[];
}

export interface PortfolioItem {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  client: string;
  industry: string;
  category: string;
  image: string;
  gallery: string[];
  metric: string;
  metricLabel: string;
  deliverables: string[];
  challenge: string;
  solution: string;
  results: string[];
  clientQuote?: {
    text: string;
    author: string;
    role: string;
  };
}

export interface ArticleItem {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  date: string;
  author: string;
  authorRole: string;
  image: string;
  content: string[];
}

export interface TestimonialItem {
  quote: string;
  author: string;
  role: string;
  company: string;
  rating: number;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface CompanyReview {
  id: string;
  clientName: string;
  clientRole: string;
  companyName: string;
  companyIndustry: string;
  avatar: string;
  rating: number;
  reviewTitle: string;
  reviewText: string;
  serviceUsed: string;
  outcomeMetric: string;
  verified: boolean;
  date: string;
}
