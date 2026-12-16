import type { Metadata } from "next";
import { SITE } from "@/content/site";

/** Per-page title, description, canonical and social tags in one call. */
export function pageMetadata(title: string, description: string, path: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: `${title} | ${SITE.name}`,
      description,
      url: path,
      siteName: SITE.name,
      type: "website",
      images: "/opengraph-image",
    },
  };
}
