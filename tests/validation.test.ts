import { describe, expect, it } from "vitest";
import { getResource, resourceSchema } from "@/lib/admin/resources";
import { hashPassword, verifyPassword } from "@/lib/auth/password";
import { isSameOrigin } from "@/lib/http";
import { contactSchema, fieldErrors, normalizeUrl, auditLeadSchema, fromAuditLead } from "@/lib/validation/contact";
import { settingsSchema } from "@/lib/validation/settings";

const enquiry = {
  full_name: "Asha Rao",
  business_name: "Rao Dental",
  email: "asha@example.com",
  phone: "+91 98765 43210",
  website_url: "raodental.in",
  service: "SEO Services",
  budget: "Not decided yet",
  message: "",
  intent: "general",
  preferred_date: "",
  preferred_time: "",
  timezone: "Asia/Kolkata",
  consent: true,
  source_path: "/contact",
  company_fax: "",
};

describe("contact form", () => {
  it("accepts a valid enquiry and completes a bare domain", () => {
    expect(contactSchema.parse(enquiry).website_url).toBe("https://raodental.in");
  });

  it("reports each bad field", () => {
    const result = contactSchema.safeParse({ ...enquiry, email: "nope", phone: "call me", consent: false, service: "" });
    expect(result.success).toBe(false);
    expect(Object.keys(fieldErrors(result.error!)).sort()).toEqual(["consent", "email", "phone", "service"]);
  });

  it("rejects script and data addresses as a website", () => {
    for (const website_url of ["javascript:alert(1)", "data:text/html,x"]) {
      expect(contactSchema.safeParse({ ...enquiry, website_url }).success).toBe(false);
    }
  });

  it("leaves an empty website empty", () => {
    expect(normalizeUrl("  ")).toBe("");
  });
});

describe("admin validation", () => {
  const plan = { name: "Starter", price_inr: 9999, description: "d", features: ["a"], highlighted: false, sort_order: 1, published: true };

  it("accepts a plan and rejects a negative or missing price", () => {
    const schema = resourceSchema(getResource("pricing")!);
    expect(schema.safeParse(plan).success).toBe(true);
    expect(schema.safeParse({ ...plan, price_inr: -1 }).success).toBe(false);
    expect(schema.safeParse({ ...plan, price_inr: undefined }).success).toBe(false);
  });

  it("does not treat object internals as a resource", () => {
    expect(getResource("__proto__")).toBeUndefined();
    expect(getResource("constructor")).toBeUndefined();
  });

  it("only allows web links in settings", () => {
    const empty = Object.fromEntries(Object.keys(settingsSchema.shape).map((key) => [key, ""]));
    expect(settingsSchema.safeParse(empty).success).toBe(true);
    expect(settingsSchema.safeParse({ ...empty, x_url: "javascript:alert(1)" }).success).toBe(false);
    expect(settingsSchema.safeParse({ ...empty, whatsapp_number: "98765 43210" }).success).toBe(false);
  });
});

describe("security helpers", () => {
  it("hashes passwords with a fresh salt and verifies them", async () => {
    const [a, b] = await Promise.all([hashPassword("correct horse battery"), hashPassword("correct horse battery")]);
    expect(a).not.toBe(b);
    expect(await verifyPassword("correct horse battery", a)).toBe(true);
    expect(await verifyPassword("wrong", a)).toBe(false);
    expect(await verifyPassword("x", "not-a-hash")).toBe(false);
  });

  it("accepts only same-origin writes", () => {
    const request = (origin?: string) =>
      new Request("http://site.test/api", { method: "POST", headers: { host: "site.test", ...(origin && { origin }) } });
    expect(isSameOrigin(request("http://site.test"))).toBe(true);
    expect(isSameOrigin(request("http://evil.test"))).toBe(false);
    expect(isSameOrigin(request())).toBe(false);
  });
});

describe("short audit form", () => {
  const lead = { intent: "audit", full_name: "Test Rahul", phone: "9876543210", website_url: "example.in", service: "Not sure yet", budget: "₹10,000 – ₹25,000", consent: true, source_path: "/contact", company_fax: "" };

  it("accepts four fields and records a consultation request", () => {
    const parsed = auditLeadSchema.transform(fromAuditLead).parse(lead);
    expect(parsed).toMatchObject({ intent: "consultation", website_url: "https://example.in", email: "" });
  });

  it("needs a budget, but not a website", () => {
    expect(auditLeadSchema.safeParse({ ...lead, website_url: "" }).success).toBe(true);
    expect(auditLeadSchema.safeParse({ ...lead, budget: "" }).success).toBe(false);
  });
});
