import { z } from "zod";

import {
  AD_BUDGET_OPTIONS,
  ATTRIBUTION_KEYS,
  type AttributionKey,
  BUDGET_OPTIONS,
  BUSINESS_TYPES,
  LANDING_SERVICES,
  PROJECT_BUDGET_OPTIONS,
  SERVICE_OPTIONS,
  TIME_SLOTS,
} from "./options";

export { BUDGET_OPTIONS, SERVICE_OPTIONS, TIME_SLOTS };

const text = (label: string, max: number) =>
  z.string().trim().min(2, `Please enter your ${label}`).max(max, `That ${label} is too long`);

/** Adds https:// when the visitor types a bare domain. Empty stays empty. */
export function normalizeUrl(value: string): string {
  const trimmed = value.trim();
  if (!trimmed) return "";
  return /^[a-z][a-z0-9+.-]*:/i.test(trimmed) ? trimmed : `https://${trimmed}`;
}

function isWebUrl(value: string): boolean {
  if (!value) return true;
  try {
    const url = new URL(value);
    return (url.protocol === "http:" || url.protocol === "https:") && /\.[a-z]{2,}$/i.test(url.hostname);
  } catch {
    return false;
  }
}

// Tracking values come from the address bar, so they are trimmed to a sane length and never rejected.
const tracked = z.string().transform((v) => v.trim().slice(0, 500)).optional().catch(undefined);
const attribution = z
  .object(Object.fromEntries(ATTRIBUTION_KEYS.map((key) => [key, tracked])) as Record<AttributionKey, typeof tracked>)
  .optional()
  .catch(undefined);
/** One id per filled-in form, so a double press or retry is stored once. */
const submissionId = z.uuid().optional().catch(undefined);

export const contactSchema = z.object({
  full_name: text("name", 100),
  business_name: text("business name", 140),
  email: z.string().trim().max(200).pipe(z.email("Enter a valid email address")),
  phone: z
    .string()
    .trim()
    .max(30, "That number is too long")
    .refine((v) => /^\+?[\d\s().-]+$/.test(v) && v.replace(/\D/g, "").length >= 7, "Enter a valid phone number"),
  website_url: z.string().max(300).transform(normalizeUrl).refine(isWebUrl, "Enter a valid website address"),
  service: z.enum(SERVICE_OPTIONS, { error: "Choose a service" }),
  budget: z.enum(BUDGET_OPTIONS, { error: "Choose a budget range" }),
  message: z.string().trim().max(3000, "Please keep this under 3,000 characters"),
  intent: z.enum(["general", "consultation"]),
  preferred_date: z.union([z.literal(""), z.iso.date("Choose a valid date")]),
  preferred_time: z.union([z.literal(""), z.enum(TIME_SLOTS)]),
  timezone: z.string().max(80),
  consent: z.literal(true, { error: "Please agree so we can reply to you" }),
  source_path: z.string().max(200),
  // Honeypot: hidden from people, tempting to bots.
  company_fax: z.string().max(200),
  attribution,
  submission_id: submissionId,
  business_type: z.string().max(60).optional(),
});

/** The three-field form on the ad landing page. */
export const quickLeadSchema = z.object({
  intent: z.literal("quick"),
  full_name: contactSchema.shape.full_name,
  phone: contactSchema.shape.phone,
  service: contactSchema.shape.service,
  consent: contactSchema.shape.consent,
  source_path: contactSchema.shape.source_path,
  company_fax: contactSchema.shape.company_fax,
  attribution,
  submission_id: submissionId,
});

/** The short form behind "Book a Free Audit": name, phone, website and monthly ad budget. */
export const auditLeadSchema = z.object({
  intent: z.literal("audit"),
  full_name: contactSchema.shape.full_name,
  phone: contactSchema.shape.phone,
  website_url: contactSchema.shape.website_url,
  service: contactSchema.shape.service,
  budget: z.enum(AD_BUDGET_OPTIONS, { error: "Choose a budget range" }),
  consent: contactSchema.shape.consent,
  source_path: contactSchema.shape.source_path,
  company_fax: contactSchema.shape.company_fax,
  attribution,
  submission_id: submissionId,
});

export function fromAuditLead(lead: z.output<typeof auditLeadSchema>): ContactData {
  return {
    ...lead,
    intent: "consultation",
    budget: lead.budget as ContactData["budget"],
    business_name: "",
    email: "",
    message: "",
    preferred_date: "",
    preferred_time: "",
    timezone: "",
  };
}

/** The form on the service landing pages: name, mobile, website, service and budget. */
export const landingLeadSchema = z.object({
  intent: z.literal("landing"),
  full_name: contactSchema.shape.full_name,
  phone: contactSchema.shape.phone,
  service: z.enum(LANDING_SERVICES, { error: "Choose a service" }),
  website_url: contactSchema.shape.website_url.default(""),
  business_type: z.enum(BUSINESS_TYPES).optional(),
  budget: z.enum([...new Set([...AD_BUDGET_OPTIONS, ...PROJECT_BUDGET_OPTIONS])] as [string, ...string[]], { error: "Choose a budget range" }),
  consent: contactSchema.shape.consent,
  source_path: contactSchema.shape.source_path,
  company_fax: contactSchema.shape.company_fax,
  attribution,
  submission_id: submissionId,
});

export function fromLandingLead(lead: z.output<typeof landingLeadSchema>): ContactData {
  return {
    ...lead,
    intent: "general",
    service: lead.service as ContactData["service"],
    budget: lead.budget as ContactData["budget"],
    business_name: "",
    email: "",
    message: "",
    preferred_date: "",
    preferred_time: "",
    timezone: "",
  };
}

/** Gives a short enquiry the same shape as a full one, with the unasked fields left empty. */
export function fromQuickLead(lead: z.output<typeof quickLeadSchema>): ContactData {
  return {
    ...lead,
    intent: "general",
    business_name: "",
    email: "",
    website_url: "",
    budget: "" as ContactData["budget"], // not asked
    message: "",
    preferred_date: "",
    preferred_time: "",
    timezone: "",
  };
}

export type ContactInput = z.input<typeof contactSchema>;
export type ContactData = z.output<typeof contactSchema>;

export function fieldErrors(error: z.ZodError): Record<string, string> {
  const errors: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "form");
    errors[key] ??= issue.message;
  }
  return errors;
}
