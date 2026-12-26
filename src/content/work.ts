/*
 * Portfolio projects and campaign strategies.
 *
 * Every entry below is a demonstration (isDemo: true): a plan showing how the work would be done, with no
 * client and no results. To publish real work, add an entry with isDemo: false, the client's permission,
 * and only figures you can show evidence for in `results`, `outcomes` and `screenshot`.
 */
export const CATEGORIES = ["Google Ads", "Meta Ads", "Website Development", "Shopify Development", "SEO", "Business Automation"] as const;
export type Category = (typeof CATEGORIES)[number];

export interface Project {
  slug: string;
  name: string;
  category: Category;
  industry: string;
  services: string[];
  technologies: string[];
  description: string;
  steps: string[];
  measures: string[];
  isDemo: boolean;
  /** Real projects only: a file in /public, and outcomes you can prove. */
  screenshot?: string;
  outcomes?: string[];
  /** The rating the client gave, out of 5. */
  rating?: number;
}

export interface Strategy {
  slug: string;
  title: string;
  industry: string;
  overview: string;
  challenges: string[];
  startingPoint: string;
  plan: string[];
  /** Suggested monthly ad budget and test period, not a record of spend. */
  budget: string;
  duration: string;
  /** Share of the ad budget, in percent. */
  split: { label: string; share: number }[];
  measures: string[];
  isDemo: boolean;
  /** Real case studies only: before and after figures from the client's own accounts. */
  results?: { label: string; before: number; after: number; unit: "₹" | "%" | "x" | "" }[];
}

const demo = (slug: string, name: string, category: Category, industry: string, services: string[], technologies: string[], description: string, steps: string[], measures: string[]): Project =>
  ({ slug, name, category, industry, services, technologies, description, steps, measures, isDemo: true });

/* Client work, limited to what each client's own testimonial says. Add screenshot and outcomes when you have proof. */
const client = (slug: string, name: string, category: Category, industry: string, services: string[], technologies: string[], description: string, steps: string[], rating: number): Project =>
  ({ slug, name, category, industry, services, technologies, description, steps, rating, measures: [], isDemo: false });

export const PROJECTS: Project[] = [
  client("singh-infra-google-ads", "Singh Infra", "Google Ads", "Real Estate",
    ["Google Ads", "Landing pages", "Reporting"], ["Google Ads"],
    "Google Ads and landing page work for property enquiries.",
    ["Improved Google Ads targeting", "Improved the landing pages", "Reported where the budget was going"], 4),
  client("adesent-meta-ads", "adesent", "Meta Ads", "E-commerce",
    ["Meta Ads", "Ad creatives", "Campaign structure"], ["Meta Ads Manager"],
    "Meta Ads work for an e-commerce brand.",
    ["Studied the products and target audience", "Improved the advertising creatives", "Improved the campaign structure and customer journey"], 4),
  client("ulovo-website-and-seo", "Ulovo", "Website Development", "Business website",
    ["Website development", "SEO"], ["Responsive web design"],
    "A clean, responsive business website with SEO.",
    ["Built a responsive website", "Explained each step in plain language"], 4.5),
  client("shopify-store-saksham-rawat", "Shopify store for Saksham Rawat", "Shopify Development", "E-commerce",
    ["Store development", "Payment gateway", "Courier integration"], ["Shopify"],
    "A Shopify store with payments and courier delivery set up.",
    ["Developed the store", "Integrated the payment gateway", "Integrated the courier service"], 4.5),
  demo("local-seo-for-a-car-detailing-studio", "Local SEO for a car detailing studio", "SEO", "Local Business",
    ["Profile optimisation", "Service pages", "Review requests"], ["Google Business Profile", "Search Console"],
    "How we would help a studio show up when drivers nearby search for detailing.",
    ["Complete the Business Profile with services and photos", "A page per service with price ranges", "Ask every customer for an honest review"],
    ["Calls and direction requests", "Local search positions", "Website enquiries"]),
  demo("enquiry-follow-up-automation", "Enquiry follow-up automation", "Business Automation", "Services",
    ["Lead capture", "WhatsApp alerts", "Follow-up reminders"], ["Website forms", "CRM", "WhatsApp Business Platform"],
    "How we would make sure every enquiry gets a reply and a next step.",
    ["One inbox for website and ad enquiries", "Instant acknowledgement and owner assignment", "Reminders until the lead is closed"],
    ["First response time", "Leads without follow-up", "Meetings booked"]),
];

const plan = (s: Omit<Strategy, "isDemo">): Strategy => ({ ...s, isDemo: true });

export const STRATEGIES: Strategy[] = [
  plan({
    slug: "real-estate", title: "Site visits for a residential project", industry: "Real Estate",
    overview: "A developer selling one project who needs serious buyers, not just form fills.",
    challenges: ["Many enquiries are outside the budget range", "Sales calls go out a day late"],
    startingPoint: "Note current enquiries, site visits and response time before starting.",
    plan: ["Search ads on location and configuration", "Meta lead forms that ask budget and timeline", "Instant WhatsApp reply and routing to sales"],
    budget: "₹50,000 – ₹1,00,000 a month", duration: "90-day test",
    split: [{ label: "Google Search", share: 50 }, { label: "Meta lead ads", share: 35 }, { label: "Retargeting", share: 15 }],
    measures: ["Cost per qualified lead", "Lead to site-visit rate", "Response time"],
  }),
  plan({
    slug: "healthcare-and-dental", title: "Appointments for a dental clinic", industry: "Healthcare and Dental",
    overview: "A neighbourhood clinic that relies on referrals and wants new patients nearby.",
    challenges: ["Not visible for treatment searches", "Missed calls during procedures"],
    startingPoint: "Count new-patient calls and bookings for one month first.",
    plan: ["Search ads by treatment within a set radius", "Google Business Profile clean-up", "Missed-call WhatsApp follow-up"],
    budget: "₹15,000 – ₹30,000 a month", duration: "60-day test",
    split: [{ label: "Google Search", share: 70 }, { label: "Meta local ads", share: 20 }, { label: "Retargeting", share: 10 }],
    measures: ["Cost per enquiry", "Calls answered", "Appointments booked"],
  }),
  plan({
    slug: "ecommerce-and-shopify", title: "Profitable sales for an online store", industry: "E-commerce and Shopify",
    overview: "A direct-to-consumer brand with a working store and unclear ad returns.",
    challenges: ["Purchases are not tracked correctly", "Visitors leave at checkout"],
    startingPoint: "Fix tracking, then record conversion rate, order value and margin.",
    plan: ["Catalogue ads and creative tests on Meta", "Shopping and search ads on Google", "Checkout and product page fixes"],
    budget: "₹30,000 – ₹75,000 a month", duration: "90-day test",
    split: [{ label: "Meta prospecting", share: 45 }, { label: "Google Shopping and Search", share: 40 }, { label: "Retargeting", share: 15 }],
    measures: ["ROAS against margin", "Conversion rate", "Cost per purchase"],
  }),
  plan({
    slug: "education-and-coaching", title: "Demo-class bookings for a coaching institute", industry: "Education and Coaching",
    overview: "An institute filling batches in an admission season.",
    challenges: ["Enquiries spike and go unanswered", "Parents compare several institutes"],
    startingPoint: "Record last season's enquiries, demos and admissions.",
    plan: ["Search ads by course and city area", "Meta ads with faculty and classroom videos", "Reminders before each demo class"],
    budget: "₹20,000 – ₹50,000 a month", duration: "One admission season",
    split: [{ label: "Google Search", share: 50 }, { label: "Meta ads", share: 40 }, { label: "Retargeting", share: 10 }],
    measures: ["Cost per demo booking", "Demo attendance", "Admissions"],
  }),
  plan({
    slug: "local-businesses", title: "More calls for a local service business", industry: "Local Businesses",
    overview: "A salon, gym or repair service serving a few neighbourhoods.",
    challenges: ["Money spent on boosted posts with no calls", "Ads shown far outside the service area"],
    startingPoint: "Track calls and walk-ins by source for two weeks.",
    plan: ["Tight radius targeting", "Call and WhatsApp ads", "Review requests after each visit"],
    budget: "₹10,000 – ₹25,000 a month", duration: "45-day test",
    split: [{ label: "Google Search", share: 60 }, { label: "Meta local ads", share: 40 }],
    measures: ["Cost per call", "Bookings", "Repeat visits"],
  }),
];

export const getProject = (slug: string) => PROJECTS.find((item) => item.slug === slug);
