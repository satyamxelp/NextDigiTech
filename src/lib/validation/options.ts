export const SERVICE_OPTIONS = [
  "Performance Marketing",
  "SEO Services",
  "Social Media Marketing",
  "Website Development",
  "Business Automation",
  "Complete growth strategy",
  "Not sure yet",
] as const;

export const BUDGET_OPTIONS = [
  "Under ₹25,000 / $300",
  "₹25,000–₹75,000 / $300–$900",
  "₹75,000–₹2,00,000 / $900–$2,400",
  "Above ₹2,00,000 / $2,400",
  "Not decided yet",
] as const;

export const TIME_SLOTS = ["Morning (9–12)", "Afternoon (12–4)", "Evening (4–8)"] as const;

// Ad landing pages. hosting/contact.php holds the same lists (a test checks this).
export const BUSINESS_TYPES = [
  "Real Estate",
  "Interior Design",
  "Dental Clinic",
  "Healthcare",
  "Gym or Fitness",
  "Coaching Institute",
  "Restaurant",
  "Hotel",
  "Solar Installation",
  "Packers and Movers",
  "Car Detailing",
  "E-commerce",
  "Local Service Business",
  "B2B Company",
  "Other",
] as const;

export const AD_BUDGET_OPTIONS = [
  "Below ₹10,000",
  "₹10,000 – ₹25,000",
  "₹25,000 – ₹50,000",
  "₹50,000 – ₹1,00,000",
  "Above ₹1,00,000",
  "Not decided yet",
] as const;

export const PROJECT_BUDGET_OPTIONS = [
  "Below ₹25,000",
  "₹25,000 – ₹50,000",
  "₹50,000 – ₹1,00,000",
  "Above ₹1,00,000",
  "Not decided yet",
] as const;

export const LANDING_SERVICES = [
  "Google Ads Management",
  "Meta Ads Management",
  "Lead Generation",
  "Website Development",
  "SEO Services",
  "Social Media Marketing",
  "Business Automation",
  "Shopify Development",
] as const;

export const ATTRIBUTION_KEYS = [
  "utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gclid", "gbraid", "wbraid", "landing_page", "referrer",
] as const;
export type AttributionKey = (typeof ATTRIBUTION_KEYS)[number];
export type Attribution = Partial<Record<AttributionKey, string>>;
