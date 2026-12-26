export const SITE = {
  name: "Next Digitech",
  shortName: "Next Digitech",
  tagline: "We Turn Digital Presence Into Business Growth.",
  type: "Digital Marketing & Technology Agency",
  description:
    "Next Digitech helps ambitious businesses generate more leads and grow revenue through performance marketing, SEO, websites and intelligent automation. Serving India, the USA, the UK, Australia and beyond.",
  city: "Delhi",
  founded: "2024",
  markets: ["India", "United States", "United Kingdom", "Australia", "Worldwide"],
} as const;

export const NAV_LINKS = [
  { href: "/services", label: "Services" },
  { href: "/google-ads-agency", label: "Google Ads" },
  { href: "/meta-ads-agency", label: "Meta Ads" },
  { href: "/industries", label: "Industries" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/case-studies", label: "Case Studies" },
  { href: "/pricing", label: "Pricing" },
  { href: "/about", label: "About" },
  { href: "/blog", label: "Blog" },
] as const;

export const CAPABILITIES = [
  { icon: "google", label: "Google Ads" },
  { icon: "meta", label: "Meta Ads" },
  { icon: "seo", label: "SEO" },
  { icon: "web", label: "Web Development" },
  { icon: "automation", label: "Marketing Automation" },
] as const;

export const WHY_US = [
  {
    icon: "data",
    title: "Data-driven strategies",
    description:
      "Every plan starts with search demand, audience data and your own numbers, so budget goes where buyers actually are.",
  },
  {
    icon: "report",
    title: "Transparent reporting",
    description:
      "You see spend, leads and cost per lead in plain language. Your ad accounts and data stay yours.",
  },
  {
    icon: "roi",
    title: "ROI-focused campaigns",
    description:
      "We optimise for enquiries, bookings and sales, not for impressions that look good on a slide.",
  },
  {
    icon: "custom",
    title: "Customised growth strategies",
    description:
      "A dental clinic and a SaaS startup do not grow the same way. Your strategy is built around your sales cycle.",
  },
  {
    icon: "tech",
    title: "Technology-powered marketing",
    description:
      "Tracking, CRM and WhatsApp automation make sure a lead you paid for is never left waiting.",
  },
] as const;

export const PROCESS_STEPS = [
  {
    title: "Discovery & Strategy",
    description:
      "We learn your business, margins, customers and goals, then agree what success looks like and how it will be measured.",
    output: "Goals and measurement plan",
  },
  {
    title: "Research & Planning",
    description:
      "Keyword, competitor and audience research, a tracking audit and a channel plan with realistic budgets.",
    output: "Channel and content roadmap",
  },
  {
    title: "Campaign Execution",
    description:
      "Ads, content, landing pages and automations go live, with conversion tracking checked before any budget is spent.",
    output: "Live campaigns with tracking",
  },
  {
    title: "Performance Optimization",
    description:
      "We test creatives, audiences, bids and pages, moving budget toward what produces qualified leads.",
    output: "Ongoing tests and fixes",
  },
  {
    title: "Reporting & Growth",
    description:
      "A clear monthly report shows what happened, what it cost and what we will change next.",
    output: "Monthly report and next steps",
  },
] as const;

export const INDUSTRIES = [
  {
    slug: "real-estate",
    icon: "building",
    title: "Real Estate",
    summary: "Fill site visits with buyers who fit your project, price band and location.",
    challenges: ["High cost per enquiry", "Unqualified leads", "Slow follow-up by sales teams"],
    approach: [
      "Location and budget-targeted Google and Meta campaigns",
      "Project landing pages with brochure and site-visit forms",
      "Instant WhatsApp replies and lead routing to sales",
    ],
  },
  {
    slug: "healthcare",
    icon: "health",
    title: "Healthcare & Dental",
    summary: "Help patients nearby find your clinic, trust it and book an appointment.",
    challenges: ["Invisible in local search", "Missed calls and no-shows", "Advertising policy limits"],
    approach: [
      "Local SEO and Google Business Profile optimisation",
      "Treatment-specific pages written in patient language",
      "Appointment reminders and follow-ups over WhatsApp",
    ],
  },
  {
    slug: "restaurants",
    icon: "food",
    title: "Restaurants & Hospitality",
    summary: "Turn local attention into reservations, direct orders and repeat guests.",
    challenges: ["Heavy aggregator commissions", "Quiet weekdays", "Inconsistent social presence"],
    approach: [
      "Instagram content planned around your menu and calendar",
      "Geo-targeted offers for slow periods",
      "Direct booking and ordering pages that load fast on mobile",
    ],
  },
  {
    slug: "ecommerce",
    icon: "shop",
    title: "E-commerce",
    summary: "Grow revenue profitably by improving ad efficiency and the path to checkout.",
    challenges: ["Rising acquisition costs", "Abandoned carts", "Weak repeat purchase rate"],
    approach: [
      "Shopping and Meta catalogue campaigns managed to margin",
      "Product page and checkout conversion optimisation",
      "Cart recovery and post-purchase automation",
    ],
  },
  {
    slug: "saas-technology",
    icon: "cpu",
    title: "SaaS & Technology",
    summary: "Build a predictable pipeline of demos and trials from search and paid channels.",
    challenges: ["Long sales cycles", "Attribution gaps", "Crowded search results"],
    approach: [
      "Intent-led SEO around problems, comparisons and use cases",
      "Paid search and retargeting tied to CRM stages",
      "Landing page experiments for demo and trial sign-ups",
    ],
  },
] as const;

export const FAQS = [
  {
    question: "What is performance marketing?",
    answer:
      "Advertising that is judged by results you can count, such as enquiries, bookings and sales. We track what each one costs and move budget toward what works.",
  },
  {
    question: "How soon will ads show results?",
    answer:
      "Ads can bring visitors within days, but the first few weeks are mostly testing. Expect a clearer picture after one to three months. Results depend on your offer, budget and competition, so we do not guarantee numbers.",
  },
  {
    question: "Can a new business use performance marketing?",
    answer:
      "Yes, if the product or service already has some demand. We suggest starting with a small test budget and increasing it only when the cost per lead or sale makes sense for you.",
  },
  {
    question: "How long does SEO take?",
    answer:
      "Technical fixes can be picked up within weeks, but meaningful organic growth usually takes three to six months, and longer in competitive markets or on a new website. We report progress on rankings, traffic and enquiries each month so you can see movement along the way.",
  },
  {
    question: "What is the minimum advertising budget?",
    answer:
      "It depends on your industry, location and competition, because click costs vary widely. We check search volumes and expected costs, then recommend a budget on your strategy call. Advertising budget is separate from our fee and is paid directly to Google or Meta.",
  },
  {
    question: "Do you work with international clients?",
    answer:
      "Yes. We work with businesses in India, the USA, the UK, Australia and elsewhere. Meetings are arranged around your time zone and reporting is shared online.",
  },
  {
    question: "Can you build websites?",
    answer:
      "Yes. We build business websites, landing pages and e-commerce stores, with speed, mobile experience, SEO and conversion tracking included from the start.",
  },
  {
    question: "How do you measure campaign performance?",
    answer:
      "We set up conversion tracking for calls, forms, WhatsApp clicks and purchases, then report spend, leads, cost per lead, conversion rate and, where your CRM allows it, revenue. You keep access to your own ad and analytics accounts.",
  },
] as const;
