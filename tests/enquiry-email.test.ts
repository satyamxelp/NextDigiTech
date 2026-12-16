import { describe, expect, it } from "vitest";
import { enquiryEmail } from "@/lib/enquiry-email";
import { contactSchema, fromQuickLead, quickLeadSchema } from "@/lib/validation/contact";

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

describe("short enquiry from the ad page", () => {
  const lead = fromQuickLead(
    quickLeadSchema.parse({
      intent: "quick", full_name: "Ravi", phone: "+91 98765 43210", service: "SEO Services",
      consent: true, source_path: "/get-started?utm_campaign=dec", company_fax: "",
    }),
  );

  it("builds an email without empty rows or a reply-by-email button", () => {
    const { subject, html, text } = enquiryEmail(lead);
    expect(subject).toBe("New enquiry: Ravi");
    expect(html).not.toContain("mailto:");
    expect(text).not.toContain("Monthly budget");
    expect(text).toContain("Sent from: /get-started?utm_campaign=dec");
  });
});
