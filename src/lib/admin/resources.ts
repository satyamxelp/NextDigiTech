import { z } from "zod";
import { SERVICE_ICONS } from "@/content/types";

/*
 * One description per editable resource. The form, the validation, the table and the
 * SQL column list are all derived from it, so a new field is added in one place
 * (plus a migration). Safe to import from the browser.
 */
export type FieldDef = {
  name: string;
  label: string;
  required?: boolean;
  help?: string;
  wide?: boolean;
} & (
  | { type: "text" | "slug" | "email" | "textarea" | "markdown"; max?: number }
  | { type: "number" | "boolean" | "date" | "list" }
  | { type: "select"; options: readonly string[] }
  | { type: "pairs"; keys: [{ name: string; label: string }, { name: string; label: string }] }
);

export interface ResourceDef {
  key: string;
  table: string;
  label: string;
  singular: string;
  description: string;
  orderBy: string;
  columns: { name: string; label: string }[];
  fields: FieldDef[];
  defaults: Record<string, unknown>;
}

export const LEAD_STATUSES = [
  "new", "contacted", "follow_up", "qualified", "proposal_sent", "negotiation", "converted", "lost", "spam",
] as const;
export const statusLabel = (value: string) => value.replaceAll("_", " ");
export type LeadStatus = (typeof LEAD_STATUSES)[number];

const sortOrder: FieldDef = { name: "sort_order", label: "Display order", type: "number", help: "Lower numbers appear first." };
const published: FieldDef = { name: "published", label: "Published on the website", type: "boolean" };
const slug: FieldDef = { name: "slug", label: "URL slug", type: "slug", required: true, help: "Lowercase words joined with hyphens. Changing it changes the page address." };

export const RESOURCES: Record<string, ResourceDef> = {
  leads: {
    key: "leads",
    table: "leads",
    label: "Leads",
    singular: "lead",
    description: "Your sales pipeline.",
    orderBy: "created_at DESC",
    columns: [],
    fields: [
      { name: "full_name", label: "Full name", type: "text", required: true },
      { name: "business_name", label: "Business name", type: "text" },
      { name: "email", label: "Email", type: "email" },
      { name: "phone", label: "Phone / WhatsApp", type: "text", max: 30 },
      { name: "service", label: "Service", type: "text" },
      { name: "business_type", label: "Business type", type: "text" },
      { name: "budget", label: "Budget", type: "text" },
      { name: "status", label: "Status", type: "select", options: LEAD_STATUSES, required: true },
      { name: "assigned_to", label: "Assigned to", type: "text", max: 80, help: "Name of the person handling this lead." },
      { name: "follow_up_on", label: "Follow up on", type: "date", help: "Shows on the Overview from this day." },
      { name: "deal_value_inr", label: "One-time revenue (₹)", type: "number", help: "Project or setup fee, once converted." },
      { name: "monthly_value_inr", label: "Monthly revenue (₹)", type: "number", help: "Recurring fee. Counts towards MRR while converted." },
      { name: "notes", label: "Internal notes", type: "textarea", wide: true, max: 10000 },
    ],
    defaults: { status: "new", deal_value_inr: 0, monthly_value_inr: 0 },
  },
  spend: {
    key: "spend",
    table: "ad_spend",
    label: "Ad spend",
    singular: "spend entry",
    description: "What you paid the ad platforms. Cost per lead is worked out from these entries.",
    orderBy: "spend_date DESC, channel",
    columns: [{ name: "spend_date", label: "Date" }, { name: "channel", label: "Channel" }, { name: "campaign", label: "Campaign" }, { name: "amount_inr", label: "Amount (₹)" }],
    fields: [
      { name: "spend_date", label: "Date", type: "date", required: true, help: "The day, or the first day of the period." },
      { name: "channel", label: "Channel", type: "select", options: ["Google Ads", "Meta Ads", "Other"], required: true },
      { name: "campaign", label: "Campaign", type: "text", help: "Match the utm_campaign value to see cost per campaign." },
      { name: "amount_inr", label: "Amount in ₹", type: "number", required: true },
    ],
    defaults: { channel: "Google Ads" },
  },
  services: {
    key: "services",
    table: "services",
    label: "Services",
    singular: "service",
    description: "Service cards and detail pages.",
    orderBy: "sort_order, title",
    columns: [{ name: "title", label: "Title" }, { name: "slug", label: "Slug" }, { name: "published", label: "Published" }],
    fields: [
      { name: "title", label: "Title", type: "text", required: true },
      slug,
      { name: "summary", label: "Short summary", type: "textarea", required: true, wide: true, max: 300 },
      { name: "description", label: "Full description", type: "textarea", required: true, wide: true, max: 3000 },
      { name: "icon", label: "Icon", type: "select", options: SERVICE_ICONS, required: true },
      sortOrder,
      { name: "features", label: "What's included", type: "pairs", wide: true, keys: [{ name: "title", label: "Name" }, { name: "description", label: "Description" }] },
      { name: "deliverables", label: "Deliverables", type: "list", wide: true, help: "One per line." },
      published,
    ],
    defaults: { icon: "target", sort_order: 0, published: true },
  },
  pricing: {
    key: "pricing",
    table: "pricing_plans",
    label: "Pricing",
    singular: "plan",
    description: "Monthly packages shown on the home and pricing pages.",
    orderBy: "sort_order, price_inr",
    columns: [{ name: "name", label: "Plan" }, { name: "price_inr", label: "Price (₹/month)" }, { name: "published", label: "Published" }],
    fields: [
      { name: "name", label: "Plan name", type: "text", required: true, max: 60 },
      { name: "price_inr", label: "Price in ₹ per month", type: "number", required: true },
      { name: "description", label: "Description", type: "textarea", required: true, wide: true, max: 300 },
      { name: "features", label: "Features", type: "list", wide: true, required: true, help: "One per line." },
      sortOrder,
      { name: "highlighted", label: "Mark as most popular", type: "boolean" },
      published,
    ],
    defaults: { sort_order: 0, highlighted: false, published: true },
  },
  "case-studies": {
    key: "case-studies",
    table: "case_studies",
    label: "Case studies",
    singular: "case study",
    description: "Real client work and clearly labelled sample projects.",
    orderBy: "sort_order, title",
    columns: [{ name: "title", label: "Title" }, { name: "industry", label: "Industry" }, { name: "is_demo", label: "Sample" }, { name: "published", label: "Published" }],
    fields: [
      { name: "title", label: "Title", type: "text", required: true },
      slug,
      { name: "industry", label: "Industry", type: "text", required: true },
      sortOrder,
      { name: "summary", label: "Summary", type: "textarea", required: true, wide: true, max: 300 },
      { name: "challenge", label: "Challenge", type: "textarea", required: true, wide: true, max: 3000 },
      { name: "approach", label: "Approach", type: "list", wide: true, help: "One step per line." },
      { name: "metrics", label: "Headline figures", type: "pairs", wide: true, keys: [{ name: "value", label: "Figure" }, { name: "label", label: "What it measures" }] },
      { name: "services", label: "Services involved", type: "list", wide: true, help: "One per line." },
      { name: "is_demo", label: "Sample project (labelled as not real)", type: "boolean", help: "Untick only for real client work you have permission to publish." },
      published,
    ],
    defaults: { sort_order: 0, is_demo: true, published: false },
  },
  testimonials: {
    key: "testimonials",
    table: "testimonials",
    label: "Testimonials",
    singular: "testimonial",
    description: "Publish only genuine reviews. Placeholders are labelled and disappear once a real one is published.",
    orderBy: "is_placeholder, sort_order, created_at",
    columns: [{ name: "author_name", label: "Author" }, { name: "company", label: "Company" }, { name: "is_placeholder", label: "Placeholder" }, { name: "published", label: "Published" }],
    fields: [
      { name: "quote", label: "Quote", type: "textarea", required: true, wide: true, max: 1000 },
      { name: "author_name", label: "Author name", type: "text", required: true },
      { name: "author_role", label: "Role", type: "text" },
      { name: "company", label: "Company", type: "text" },
      sortOrder,
      { name: "is_placeholder", label: "This is a placeholder, not a real review", type: "boolean" },
      published,
    ],
    defaults: { sort_order: 0, is_placeholder: false, published: false },
  },
  posts: {
    key: "posts",
    table: "blog_posts",
    label: "Blog posts",
    singular: "post",
    description: "Articles on the blog. A future date keeps a post hidden until then.",
    orderBy: "published_at DESC, title",
    columns: [{ name: "title", label: "Title" }, { name: "published_at", label: "Date" }, { name: "published", label: "Published" }],
    fields: [
      { name: "title", label: "Title", type: "text", required: true },
      slug,
      { name: "excerpt", label: "Excerpt", type: "textarea", required: true, wide: true, max: 300 },
      { name: "body", label: "Body (Markdown)", type: "markdown", required: true, wide: true, max: 50000 },
      { name: "author", label: "Author", type: "text", required: true },
      { name: "published_at", label: "Publish date", type: "date", required: true },
      published,
    ],
    defaults: { author: "Next Digitech", published: false },
  },
};

export const getResource = (key: string): ResourceDef | undefined =>
  Object.hasOwn(RESOURCES, key) ? RESOURCES[key] : undefined;

function fieldSchema(field: FieldDef): z.ZodType {
  switch (field.type) {
    case "boolean":
      return z.boolean();
    case "number":
      return z.number({ error: "Enter a whole number" }).int("Enter a whole number").min(0, "Cannot be negative").max(100_000_000);
    case "select":
      return z.enum(field.options as [string, ...string[]], { error: "Choose one" });
    case "date":
      return field.required ? z.iso.date("Choose a date") : z.union([z.literal(""), z.null(), z.iso.date("Choose a date")]);
    case "list": {
      const list = z.array(z.string().trim().min(1).max(500)).max(40);
      return field.required ? list.min(1, "Add at least one line") : list;
    }
    case "pairs": {
      const [a, b] = field.keys;
      const part = z.string().trim().min(1, "Fill in both boxes on every row, or remove the row").max(600);
      return z.array(z.object({ [a.name]: part, [b.name]: part })).max(30);
    }
    default: {
      const max = field.max ?? 200;
      let text = z.string().trim().max(max, `Keep this under ${max.toLocaleString("en-US")} characters`);
      if (field.required) text = text.min(1, "This is required");
      if (field.type === "slug") return text.regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, "Use lowercase letters, numbers and hyphens");
      if (field.type === "email") return z.union([z.literal(""), z.email("Enter a valid email address")]);
      return text;
    }
  }
}

export const resourceSchema = (resource: ResourceDef) =>
  z.object(Object.fromEntries(resource.fields.map((field) => [field.name, fieldSchema(field)])));
