import { describe, expect, it } from "vitest";
import { enquiryEmail } from "@/lib/enquiry-email";
import { contactSchema } from "@/lib/validation/contact";

const data = contactSchema.parse({
  full_name: "Asha <b>Rao</b>",
  business_name: "Test & Co",
  email: "asha@example.test",
  phone: "+91 98765 43210",
  website_url: "example.com",
  service: "SEO Services",
  budget: "Not decided yet",
  message: '<img src=x onerror="alert(1)">',
  intent: "consultation",
  preferred_date: "2026-12-16",
  preferred_time: "",
  timezone: "Asia/Kolkata",
  consent: true,
  source_path: "/contact",
  company_fax: "",
});

describe("enquiry email", () => {
  const email = enquiryEmail(data);

  it("never lets typed text become markup", () => {
    expect(email.html).not.toContain("<b>");
    expect(email.html).not.toContain("<img");
    expect(email.html).toContain("Test &amp; Co");
  });

  it("links to WhatsApp and keeps a plain-text copy", () => {
    expect(email.html).toContain("https://wa.me/919876543210");
    expect(email.text).toContain("Preferred call: Wed, 16 Dec 2026, any time (Asia/Kolkata)");
  });

  it("leaves out the WhatsApp button without a country code", () => {
    expect(enquiryEmail({ ...data, phone: "98765 43210" }).html).not.toContain("wa.me");
  });
});
