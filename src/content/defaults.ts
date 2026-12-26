import type { BlogPost, CaseStudy, PricingPlan, Service, SiteSettings, Testimonial } from "./types";

/**
 * Starting content. `pnpm db:seed` copies it into Postgres, after which the admin
 * panel is the source of truth. It is also what renders when no DATABASE_URL is set.
 */
export const DEFAULT_SERVICES: Service[] = [
  {
    slug: "performance-marketing",
    title: "Performance Marketing",
    summary: "Google and Meta campaigns built to produce qualified leads at a cost you can sustain.",
    description:
      "We plan, launch and improve paid campaigns around one question: what does it cost to win a customer? Tracking comes first, so every rupee or dollar can be traced to an enquiry, booking or sale.",
    icon: "target",
    features: [
      { title: "Google Ads", description: "Search, Performance Max, Display and YouTube campaigns structured around buying intent." },
      { title: "Facebook and Instagram Ads", description: "Creative-led campaigns with audience testing and retargeting across Meta placements." },
      { title: "Lead Generation Campaigns", description: "Lead forms and landing pages that filter for fit, connected to your CRM or WhatsApp." },
      { title: "Campaign Optimization", description: "Ongoing work on search terms, bids, creatives and budgets to lower cost per qualified lead." },
    ],
    deliverables: ["Account and tracking audit", "Campaign structure and budget plan", "Ad copy and creative variants", "Monthly performance report"],
    sort_order: 1,
    published: true,
  },
  {
    slug: "seo",
    title: "SEO Services",
    summary: "Earn steady organic traffic from people already searching for what you sell.",
    description:
      "Search traffic compounds when the foundations are right. We fix what stops search engines reading your site, then build pages and local signals around the searches that lead to business.",
    icon: "search",
    features: [
      { title: "Technical SEO", description: "Crawlability, site speed, structured data, indexing and mobile usability fixes." },
      { title: "Local SEO", description: "Google Business Profile, local pages, citations and review processes for nearby searches." },
      { title: "Keyword Research", description: "Intent-mapped keyword plan covering what to target now and what to build toward." },
      { title: "Organic Traffic Growth", description: "Content planning, on-page optimisation and internal linking that grows qualified visits." },
    ],
    deliverables: ["Technical audit with priorities", "Keyword and content map", "On-page optimisation", "Ranking and traffic report"],
    sort_order: 2,
    published: true,
  },
  {
    slug: "social-media-marketing",
    title: "Social Media Marketing",
    summary: "A consistent, well-designed presence that builds trust before the first conversation.",
    description:
      "Customers check your social profiles before they call. We plan content around your business goals, design it to look like your brand and keep it publishing on schedule.",
    icon: "share",
    features: [
      { title: "Instagram Management", description: "Posts, reels and stories planned monthly, with community replies and insights." },
      { title: "Facebook Management", description: "Page management, publishing and enquiry handling for your local audience." },
      { title: "Content Strategy", description: "Content pillars and a calendar tied to offers, seasons and customer questions." },
      { title: "Creative Design", description: "On-brand graphics, short video edits and ad creatives." },
    ],
    deliverables: ["Monthly content calendar", "Designed posts and captions", "Publishing and community replies", "Monthly insights summary"],
    sort_order: 3,
    published: true,
  },
  {
    slug: "website-development",
    title: "Website Development",
    summary: "Fast, mobile-first websites and landing pages designed to turn visitors into enquiries.",
    description:
      "Your website is where marketing spend either converts or leaks away. We design and build sites that load quickly, read clearly on a phone and make the next step obvious.",
    icon: "code",
    features: [
      { title: "Business Websites", description: "Credible, easy-to-update sites that explain what you do and why to choose you." },
      { title: "Landing Pages", description: "Focused campaign pages with one goal, built to match the ad that sent the visitor." },
      { title: "E-commerce Websites", description: "Stores with clear product pages, smooth checkout and payment integration." },
      { title: "Conversion Optimization", description: "Analytics, heatmaps and A/B tests to find and remove friction." },
    ],
    deliverables: ["Wireframes and visual design", "Responsive build", "Analytics and conversion tracking", "SEO-ready metadata and sitemap"],
    sort_order: 4,
    published: true,
  },
  {
    slug: "business-automation",
    title: "Business Automation",
    summary: "WhatsApp, CRM and follow-up automation so no lead goes cold.",
    description:
      "Speed of response often decides who wins the customer. We connect your forms, ads, WhatsApp and CRM so leads are captured, assigned and followed up without manual chasing.",
    icon: "workflow",
    features: [
      { title: "WhatsApp Automation", description: "Instant replies, qualification questions and reminders using the WhatsApp Business Platform." },
      { title: "CRM Integration", description: "Connect lead sources to your CRM so each enquiry has an owner and a history." },
      { title: "Lead Management", description: "Pipelines, lead scoring and alerts that show your team what to do next." },
      { title: "Automated Follow-ups", description: "Email and message sequences that keep prospects engaged, with easy opt-out." },
    ],
    deliverables: ["Lead journey map", "Connected forms, CRM and messaging", "Message templates and sequences", "Team handover and documentation"],
    sort_order: 5,
    published: true,
  },
];

export const DEFAULT_PRICING: PricingPlan[] = [
  {
    name: "Essential",
    price_inr: 9999,
    description: "For small businesses building a reliable online presence.",
    features: ["Basic SEO", "Social media management", "Monthly performance report"],
    highlighted: false,
    sort_order: 1,
    published: true,
  },
  {
    name: "Scale",
    price_inr: 19999,
    description: "For businesses ready to generate leads from paid and organic channels.",
    features: ["Google and Meta Ads management", "SEO optimization", "Landing page optimization", "Monthly reporting"],
    highlighted: true,
    sort_order: 2,
    published: true,
  },
  {
    name: "Complete",
    price_inr: 39999,
    description: "For companies that want one partner across the whole growth system.",
    features: ["Complete growth strategy", "Performance marketing", "SEO", "Marketing automation", "Dedicated account manager"],
    highlighted: false,
    sort_order: 3,
    published: true,
  },
];

export const DEFAULT_CASE_STUDIES: CaseStudy[] = [
  {
    slug: "real-estate-site-visits",
    title: "Qualified site visits for a residential project",
    industry: "Real Estate",
    summary: "A sample plan for turning broad property enquiries into scheduled site visits.",
    challenge:
      "A developer receives many low-intent enquiries and the sales team cannot follow up quickly enough to find serious buyers.",
    approach: [
      "Search campaigns targeting location and configuration intent",
      "A project landing page that asks budget and timeline",
      "Instant WhatsApp qualification and routing to sales",
    ],
    metrics: [
      { value: "+64%", label: "Qualified enquiries" },
      { value: "-28%", label: "Cost per site visit" },
      { value: "<5 min", label: "First response time" },
    ],
    services: ["Performance Marketing", "Website Development", "Business Automation"],
    is_demo: true,
    sort_order: 1,
    published: true,
  },
  {
    slug: "dental-clinic-local-search",
    title: "Local visibility for a multi-chair dental clinic",
    industry: "Healthcare",
    summary: "A sample plan for being found by patients searching nearby.",
    challenge:
      "The clinic relies on referrals and does not appear for treatment searches in its own neighbourhood.",
    approach: [
      "Google Business Profile rebuild and a review request process",
      "Treatment pages for high-intent local searches",
      "Online appointment requests with automated reminders",
    ],
    metrics: [
      { value: "2.1×", label: "Local search calls" },
      { value: "+47%", label: "Organic traffic" },
      { value: "-35%", label: "Missed appointments" },
    ],
    services: ["SEO Services", "Business Automation"],
    is_demo: true,
    sort_order: 2,
    published: true,
  },
  {
    slug: "d2c-store-profitability",
    title: "Profitable scaling for a D2C online store",
    industry: "E-commerce",
    summary: "A sample plan for growing revenue without letting acquisition cost run away.",
    challenge:
      "Ad spend has grown faster than orders, and many shoppers abandon the cart on mobile.",
    approach: [
      "Catalogue campaigns grouped by product margin",
      "Shorter mobile checkout and clearer product pages",
      "Cart recovery and repeat-purchase messaging",
    ],
    metrics: [
      { value: "3.4×", label: "Return on ad spend" },
      { value: "+22%", label: "Checkout completion" },
      { value: "+18%", label: "Repeat orders" },
    ],
    services: ["Performance Marketing", "Website Development", "Business Automation"],
    is_demo: true,
    sort_order: 3,
    published: true,
  },
];

export const DEFAULT_TESTIMONIALS: Testimonial[] = [1, 2, 3].map((n) => ({
  quote:
    "This space is reserved for a genuine client review. It will appear here once a customer has shared feedback and agreed to publish it.",
  author_name: "Client name",
  author_role: "Role",
  company: "Company",
  is_placeholder: true,
  sort_order: n,
  published: true,
}));

export const DEFAULT_POSTS: BlogPost[] = [
  {
    slug: "before-you-increase-ad-budget",
    title: "Five checks to make before you increase your ad budget",
    excerpt: "More spend magnifies whatever is already happening. Make sure that is something you want more of.",
    body: `More budget does not fix a leaking funnel. Before raising spend, check these five things.

## 1. Conversion tracking is accurate

Submit your own form and call your own number. If the conversion does not appear in your ad account, you are optimising blind.

## 2. You know your cost per qualified lead

Cost per lead can look healthy while most enquiries are unsuitable. Ask your sales team how many were worth a call back.

## 3. Search terms are clean

Review the search terms report and add negative keywords for job seekers, free-only searches and unrelated services.

## 4. The landing page matches the ad

A visitor who clicked for one service should not have to hunt for it on your home page.

## 5. Someone responds quickly

Decide who replies, how fast, and what happens after office hours. An automated WhatsApp acknowledgement is a good start.`,
    author: "NEXT DIGITECH",
    published_at: "2026-12-01",
    published: true,
  },
  {
    slug: "local-seo-basics",
    title: "Local SEO basics for clinics, restaurants and showrooms",
    excerpt: "The unglamorous work that helps nearby customers find you first.",
    body: `If customers visit you, local search is often your highest-intent channel.

## Complete your Google Business Profile

Choose the most specific category, keep hours current, add real photographs and list your services.

## Keep your details consistent

Your name, address and phone number should match across your website and directories.

## Ask for reviews, ethically

Ask every customer, not only happy ones, never offer incentives, and reply to what people write.

## Give each service a page

A single "Services" page rarely ranks for specific searches. Write one clear page per service you want to be found for.`,
    author: "NEXT DIGITECH",
    published_at: "2026-11-18",
    published: true,
  },
];

export const EMPTY_SETTINGS: SiteSettings = {
  contact_email: "",
  whatsapp_number: "",
  phone: "",
  booking_url: "",
  instagram_url: "",
  facebook_url: "",
  linkedin_url: "",
  x_url: "",
  youtube_url: "",
};
