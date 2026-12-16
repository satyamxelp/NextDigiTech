export interface TitledItem {
  title: string;
  description: string;
}

export const SERVICE_ICONS = ["target", "search", "share", "code", "workflow"] as const;
export type ServiceIconName = (typeof SERVICE_ICONS)[number];

export interface Service {
  slug: string;
  title: string;
  summary: string;
  description: string;
  icon: ServiceIconName;
  features: TitledItem[];
  deliverables: string[];
  sort_order: number;
  published: boolean;
}

export interface PricingPlan {
  name: string;
  price_inr: number;
  description: string;
  features: string[];
  highlighted: boolean;
  sort_order: number;
  published: boolean;
}

export interface Metric {
  value: string;
  label: string;
}

export interface CaseStudy {
  slug: string;
  title: string;
  industry: string;
  summary: string;
  challenge: string;
  approach: string[];
  metrics: Metric[];
  services: string[];
  is_demo: boolean;
  sort_order: number;
  published: boolean;
}

export interface Testimonial {
  quote: string;
  author_name: string;
  author_role: string;
  company: string;
  is_placeholder: boolean;
  sort_order: number;
  published: boolean;
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  body: string;
  author: string;
  published_at: string;
  published: boolean;
}

export interface SiteSettings {
  contact_email: string;
  whatsapp_number: string;
  phone: string;
  booking_url: string;
  instagram_url: string;
  facebook_url: string;
  linkedin_url: string;
  x_url: string;
  youtube_url: string;
}
