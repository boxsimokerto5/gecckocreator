export type ProjectCategory = 'all' | 'webapp' | 'ecommerce' | 'company' | 'mobile';

export interface Project {
  id: string;
  title: string;
  client: string;
  category: 'webapp' | 'ecommerce' | 'company' | 'mobile';
  categoryLabel: string;
  tagline: string;
  description: string;
  challenge: string;
  solution: string;
  results: string[];
  features: string[];
  techStack: string[];
  thumbnail: string;
  mockupType: 'desktop' | 'mobile' | 'dual';
  accentColor: string;
  year: string;
  duration: string;
  liveUrl?: string;
  demoMetrics?: { label: string; value: string }[];
  clientTestimonial?: {
    quote: string;
    author: string;
    role: string;
  };
}

export interface Service {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  iconName: string;
  features: string[];
  deliverables: string[];
  estimatedDays: string;
  startingPrice: string;
  recommendedFor: string;
  popular?: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  avatar: string;
  rating: number;
  content: string;
  projectTag: string;
}

export interface PricingPlan {
  id: string;
  name: string;
  tagline: string;
  price: string;
  priceNote: string;
  isPopular?: boolean;
  deliveryTime: string;
  features: { name: string; included: boolean }[];
  bestFor: string;
}

export interface FAQItem {
  question: string;
  answer: string;
  category: 'proses' | 'teknis' | 'biaya';
}
