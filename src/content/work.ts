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

export const PROJECTS: Project[] = [
  demo("search-campaign-for-a-dental-clinic", "Search campaign for a dental clinic", "Google Ads", "Healthcare",
    ["Keyword research", "Search ads", "Call and form tracking"], ["Google Ads", "Google Tag Manager", "GA4"],
    "How we would structure search ads so a clinic appears for treatment searches near it.",
    ["Separate campaigns for implants, aligners and general dentistry", "A negative keyword list for jobs, courses and free treatment", "A booking page per treatment with call and WhatsApp buttons"],
    ["Cost per enquiry", "Calls from ads", "Appointments booked"]),
  demo("lead-ads-for-a-residential-project", "Lead ads for a residential project", "Meta Ads", "Real Estate",
    ["Creative planning", "Lead forms", "Retargeting"], ["Meta Ads Manager", "Meta Pixel", "WhatsApp"],
    "How we would reach home buyers and filter casual clicks before they reach the sales team.",
    ["Lead form asking budget and possession timeline", "Walkthrough video and floor-plan creatives", "Retargeting people who watched or opened the form"],
    ["Cost per qualified lead", "Site visits scheduled", "Response time"]),
  demo("website-for-a-coaching-institute", "Website for a coaching institute", "Website Development", "Education",
    ["Page design", "Enquiry forms", "On-page SEO"], ["Next.js", "Tailwind CSS"],
    "How we would lay out courses, batches and fees so parents can enquire in a minute.",
    ["One page per course with batch timings", "A short demo-class enquiry form", "Fast, readable pages on low-end phones"],
    ["Demo-class requests", "Page speed", "Search impressions"]),
  demo("online-store-for-a-clothing-label", "Online store for a clothing label", "Shopify Development", "E-commerce",
    ["Store setup", "Payments and shipping", "Purchase tracking"], ["Shopify", "Razorpay", "GA4"],
    "How we would set up a store with clear sizing, COD rules and correct sales tracking.",
    ["Size guide and exchange policy next to the buy button", "Collections by occasion and fabric", "Test orders to verify purchase events"],
    ["Add-to-cart rate", "Checkout completion", "Return requests"]),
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
