import type { MetadataRoute } from "next";
import { LANDING_PAGES } from "@/content/landing";
import { getCaseStudies, getPosts, getServices } from "@/lib/content";
import { siteUrl } from "@/lib/site-url";

export const revalidate = 300;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [services, studies, posts] = await Promise.all([getServices(), getCaseStudies(), getPosts()]);
  const paths = [
    "", "/about", "/services", "/industries", ...(studies.length ? ["/case-studies"] : []), "/pricing", "/blog", "/contact", "/privacy-policy", "/terms",
    ...LANDING_PAGES.map((page) => `/${page.slug}`),
    ...services.map((item) => `/services/${item.slug}`),
    ...studies.map((item) => `/case-studies/${item.slug}`),
  ];
  return [
    ...paths.map((path) => ({ url: `${siteUrl}${path}` })),
    ...posts.map((post) => ({ url: `${siteUrl}/blog/${post.slug}`, lastModified: post.published_at })),
  ];
}
