import "server-only";
import { cache } from "react";
import {
  DEFAULT_CASE_STUDIES,
  DEFAULT_POSTS,
  DEFAULT_PRICING,
  DEFAULT_SERVICES,
  DEFAULT_TESTIMONIALS,
  EMPTY_SETTINGS,
} from "@/content/defaults";
import type { BlogPost, CaseStudy, PricingPlan, Service, SiteSettings, Testimonial } from "@/content/types";
import { FACEBOOK_URL, INSTAGRAM_URL, WHATSAPP_NUMBER } from "@/content/contact-details";
import { hasDatabase, query } from "./db";

/*
 * Public reads. Without a database the starting content renders. With one, a failed
 * query throws on purpose: Next keeps serving the last good page, whereas falling
 * back to defaults would quietly show prices the admin has since changed.
 */
async function read<T extends object>(sql: string, fallback: T[]): Promise<T[]> {
  if (!hasDatabase()) return fallback;
  return query<T>(sql);
}

export const getServices = cache(() =>
  read<Service>("SELECT * FROM services WHERE published ORDER BY sort_order, title", DEFAULT_SERVICES),
);

export async function getService(slug: string): Promise<Service | undefined> {
  return (await getServices()).find((service) => service.slug === slug);
}

export const getPricingPlans = cache(() =>
  read<PricingPlan>("SELECT * FROM pricing_plans WHERE published ORDER BY sort_order, price_inr", DEFAULT_PRICING),
);

const allCaseStudies = cache(() =>
  read<CaseStudy>("SELECT * FROM case_studies WHERE published ORDER BY sort_order, title", DEFAULT_CASE_STUDIES),
);

const allTestimonials = cache(() =>
  read<Testimonial>(
    "SELECT * FROM testimonials WHERE published ORDER BY is_placeholder, sort_order, created_at",
    DEFAULT_TESTIMONIALS,
  ),
);

// Sample projects and placeholder reviews are never shown to visitors. Real ones appear as soon as you add them.
export const getCaseStudies = async () => (await allCaseStudies()).filter((study) => !study.is_demo);
export const getTestimonials = async () => (await allTestimonials()).filter((item) => !item.is_placeholder);

export const getPosts = cache(() =>
  read<BlogPost>(
    "SELECT * FROM blog_posts WHERE published AND published_at <= CURRENT_DATE ORDER BY published_at DESC, title",
    DEFAULT_POSTS,
  ),
);

export async function getPost(slug: string): Promise<BlogPost | undefined> {
  return (await getPosts()).find((post) => post.slug === slug);
}

export const getSettings = cache(async (): Promise<SiteSettings> => {
  // Without a database the number comes from the environment (the export script sets it) or contact-details.ts.
  const whatsapp = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || WHATSAPP_NUMBER;
  if (!hasDatabase()) return { ...EMPTY_SETTINGS, whatsapp_number: whatsapp, facebook_url: FACEBOOK_URL, instagram_url: INSTAGRAM_URL };
  const rows = await query<{ key: keyof SiteSettings; value: string }>("SELECT key, value FROM site_settings");
  const settings = { ...EMPTY_SETTINGS };
  for (const row of rows) if (row.key in settings) settings[row.key] = row.value;
  // Adding a database must not make the published WhatsApp number disappear before it is typed into Settings.
  settings.whatsapp_number ||= whatsapp;
  settings.facebook_url ||= FACEBOOK_URL;
  settings.instagram_url ||= INSTAGRAM_URL;
  return settings;
});
