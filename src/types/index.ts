export interface NavItem {
  label: string;
  href: string;
  badge?: string;
}

export interface StatMetric {
  value: string;
  label: string;
  change?: string;
  isPositive?: boolean;
}

export interface DealCard {
  id: string;
  company: string;
  contact: string;
  avatar: string;
  value: string;
  stage: 'Qualified' | 'Proposal' | 'Negotiation' | 'Won';
  priority: 'High' | 'Medium' | 'Low';
  tag: string;
  probability: number;
  daysIdle?: number;
}

export interface LeadItem {
  id: string;
  name: string;
  title: string;
  company: string;
  email: string;
  phone: string;
  score: number;
  status: 'Hot Lead' | 'Qualified' | 'Contacted' | 'Demo Booked';
  assignedTo: string;
  avatar: string;
  dealSize: string;
}

export interface RepLeaderboardItem {
  rank: number;
  name: string;
  avatar: string;
  quotaAttained: number; // e.g. 118%
  closedRevenue: string;
  dealsCount: number;
}

export interface ActivityItem {
  id: string;
  type: 'call' | 'email' | 'deal' | 'meeting';
  title: string;
  user: string;
  time: string;
  amount?: string;
}

export interface CRMModuleItem {
  id: string;
  title: string;
  category: string;
  tagline: string;
  description: string;
  icon: string;
  keyFeatures: string[];
  metrics: { label: string; value: string };
}

export interface FeatureItem {
  id: string;
  title: string;
  description: string;
  icon: string;
  tag: string;
  highlight?: boolean;
}

export interface SolutionItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  benefits: string[];
  metric: { value: string; label: string };
  imageAlt: string;
}

export interface PricingPlan {
  id: string;
  name: string;
  tagline: string;
  priceMonthly: number;
  priceAnnual: number;
  isPopular?: boolean;
  features: string[];
  ctaText: string;
  badge?: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  avatar: string;
  rating: number;
  stats: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}
