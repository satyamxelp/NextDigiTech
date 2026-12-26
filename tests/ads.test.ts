import { describe, expect, it } from "vitest";
import { LANDING_PAGES } from "@/content/landing";
import { toCsv } from "@/lib/admin/csv";
import { leadWhere, parseLeadFilters } from "@/lib/admin/lead-filters";
import { toE164 } from "@/lib/analytics";
import { nextAttribution } from "@/lib/attribution";
import { fromLandingLead, landingLeadSchema } from "@/lib/validation/contact";
import { AD_BUDGET_OPTIONS, LANDING_SERVICES } from "@/lib/validation/options";

const form = {
  intent: "landing", service: "Google Ads Management", full_name: "Asha Rao", phone: "98765 43210",
  business_type: "Dental Clinic", budget: AD_BUDGET_OPTIONS[1], consent: true, source_path: "/google-ads-agency", company_fax: "",
};

describe("landing page form", () => {
  it("accepts the four fields and keeps attribution", () => {
    const lead = fromLandingLead(landingLeadSchema.parse({ ...form, attribution: { gclid: "abc", nonsense: "x" } }));
    expect(lead.attribution).toEqual({ gclid: "abc" });
    expect(lead.business_type).toBe("Dental Clinic");
  });
  it("requires each field and consent", () => {
    for (const key of ["full_name", "phone", "budget"]) {
      expect(landingLeadSchema.safeParse({ ...form, [key]: "" }).success).toBe(false);
    }
    expect(landingLeadSchema.safeParse({ ...form, consent: false }).success).toBe(false);
  });
  it("cuts over-long tracking values instead of rejecting the enquiry", () => {
    const lead = landingLeadSchema.parse({ ...form, attribution: { utm_term: "x".repeat(2000) } });
    expect(lead.attribution?.utm_term).toHaveLength(500);
  });
});

describe("attribution", () => {
  const first = nextAttribution(null, "https://site.test/google-ads-agency?gclid=G1&utm_campaign=c1", "https://www.google.com/", 1000);
  it("captures the click, landing page and referrer", () => {
    expect(first).toMatchObject({ gclid: "G1", utm_campaign: "c1", referrer: "https://www.google.com/" });
    expect(first.landing_page).toBe("/google-ads-agency?gclid=G1&utm_campaign=c1");
  });
  it("is kept while browsing, and replaced by a newer campaign", () => {
    expect(nextAttribution(first, "https://site.test/pricing", "https://site.test/", 2000)).toBe(first);
    expect(nextAttribution(first, "https://site.test/?wbraid=W2", "", 3000)).toMatchObject({ wbraid: "W2" });
  });
});

describe("tracking and admin helpers", () => {
  it("adds India's country code only to Indian mobiles", () => {
    expect(toE164("098765 43210")).toBe("+919876543210");
    expect(toE164("+1 (415) 555-0100")).toBe("+14155550100");
    expect(toE164("12345678")).toBe("");
  });
  it("defuses spreadsheet formulas but leaves phone numbers alone", () => {
    expect(toCsv([['=HYPERLINK("x")', "+91 98765 43210"]])).toBe(`"'=HYPERLINK(""x"")","+91 98765 43210"`);
  });
  it("binds filter values and ignores unknown ones", () => {
    const { where, values } = leadWhere(parseLeadFilters({ status: "x'--", q: "a'b", from: "2026-02-31", channel: "__proto__" }));
    expect(where).not.toContain("a'b");
    expect(values).toEqual(["a'b"]);
  });
});

describe("landing pages", () => {
  it("cover every service, each with its own title, headline, description and questions", () => {
    expect([...new Set(LANDING_PAGES.map((page) => page.service))].sort()).toEqual([...LANDING_SERVICES].sort());
    for (const key of ["slug", "metaTitle", "metaDescription", "headline"] as const) {
      expect(new Set(LANDING_PAGES.map((page) => page[key])).size).toBe(LANDING_PAGES.length);
    }
    const questions = LANDING_PAGES.flatMap((page) => page.faqs.map(([question, answer]) => question + answer));
    expect(new Set(questions).size).toBe(questions.length);
  });
});
