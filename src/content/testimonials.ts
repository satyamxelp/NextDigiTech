/*
 * Client testimonials.
 *
 * To add a real one, copy the template below into TESTIMONIALS, fill it in with the client's own words,
 * set isSample: false and, once they have approved it in writing, isPublished: true.
 *
 *   { id: "acme-2027", clientName: "", designation: "", companyName: "", industry: "", service: "",
 *     review: "", isSample: false, isPublished: false, displayOrder: 1 },
 *
 * Optional: rating (1–5, only as given by the client), profileImage and companyLogo (files in /public,
 * used with permission), reviewSource, reviewUrl, reviewDate ("2027-01-31"), isVerified (only when
 * reviewUrl shows the same review).
 */
export interface ClientTestimonial {
  id: string;
  clientName: string;
  designation?: string;
  companyName?: string;
  industry?: string;
  service?: string;
  review: string;
  rating?: number;
  profileImage?: string;
  companyLogo?: string;
  reviewSource?: string;
  reviewUrl?: string;
  reviewDate?: string;
  isVerified?: boolean;
  isPublished: boolean;
  isSample: boolean;
  displayOrder: number;
}

const sample = (displayOrder: number, clientName: string, designation: string, companyName: string, industry: string, service: string, review: string): ClientTestimonial => ({
  id: `sample-${displayOrder}`,
  clientName,
  designation,
  companyName,
  industry,
  service,
  review,
  isPublished: false,
  isSample: true,
  displayOrder,
});

/** Invented for design previews. They never appear on the live site, whatever their flags say. */
const SAMPLES: ClientTestimonial[] = [
  sample(1, "Rajesh Sharma", "Director", "[Real Estate Company]", "Real Estate", "Google Ads & Lead Generation",
    "We were struggling to generate quality property enquiries. Next Digitech helped us improve our Google Ads targeting and landing pages. Their transparent reporting made it easy to understand where our advertising budget was going."),
  sample(2, "Priya Mehta", "Founder", "[E-commerce Brand]", "E-commerce", "Meta Ads & Performance Marketing",
    "The team understood our products and target audience really well. They improved our advertising creatives, campaign structure and customer journey. Communication was excellent throughout the entire process."),
  sample(3, "Dr. Anjali Nair", "Clinic Owner", "[Dental Clinic]", "Healthcare", "Lead Generation & WhatsApp Automation",
    "Next Digitech helped us improve our online presence and attract more relevant patient enquiries. Their WhatsApp integration also made appointment follow-ups much easier for our reception team."),
  sample(4, "Neha Kapoor", "Co-Founder", "[D2C Fashion Brand]", "Fashion & Retail", "Shopify Development",
    "Our Shopify store looks professional, loads quickly and provides a much smoother shopping experience. The team handled everything from store development to payment gateway and courier integration."),
  sample(5, "Amit Verma", "Operations Manager", "[Logistics Company]", "Logistics", "Business Automation & CRM Integration",
    "Next Digitech automated our lead management and follow-up process. Our team now spends less time on repetitive tasks and more time communicating with potential customers."),
  sample(6, "Suresh Iyer", "Managing Director", "[Education Institute]", "Education", "Website Development & SEO",
    "We wanted a modern website that could represent our business professionally. Next Digitech delivered a clean, responsive website and explained every step of the development process in simple language."),
];

export const TESTIMONIALS: ClientTestimonial[] = [...SAMPLES];
