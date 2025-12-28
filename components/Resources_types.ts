
export interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  tag: 'AI UPDATE' | 'TUTORIAL' | 'SECURITY' | 'GUIDE' | 'NEWS';
  imageGradient: string;
}

export interface FAQItem {
  id: number;
  q: string;
  a: string;
  category: string;
}

export interface PricingFeature {
  text: string;
  included: boolean;
}

export interface PricingPlan {
  name: string;
  price: number;
  description: string;
  features: PricingFeature[];
  popular?: boolean;
  color: string;
}

export interface DocSection {
    id: string;
    title: string;
    content: string;
    subSections?: { id: string, title: string }[];
}
