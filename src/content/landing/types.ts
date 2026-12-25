import type { LANDING_SERVICES } from "@/lib/validation/options";

export type Item = [title: string, text: string];

export interface LandingPlan {
  name: string;
  /** Rupees per month, or null to show "Custom quote". */
  price: number | null;
  unit?: "/month" | " one-time";
  features: string[];
  recommended?: boolean;
}

export interface LandingContent {
  slug: string;
  service: (typeof LANDING_SERVICES)[number];
  budget: "advertising" | "project";
  name: string;
  metaTitle: string;
  metaDescription: string;
  badge: string;
  headline: string;
  subheadline: string;
  benefits: string[];
  startingPrice: string;
  priceNote: string;
  problemsTitle: string;
  problems: Item[];
  servicesTitle: string;
  services: Item[];
  industriesTitle: string;
  industries: Item[];
  processTitle: string;
  process: Item[];
  whyTitle: string;
  why: Item[];
  /** An illustration of the report a client receives. Never real figures. */
  report: { title: string; intro: string; stats: Item[]; columns: string[]; rows: string[][] };
  plansTitle: string;
  plans: LandingPlan[];
  planNotes: string[];
  scenarios: Item[];
  faqs: Item[];
  ctaTitle: string;
  ctaText: string;
}
