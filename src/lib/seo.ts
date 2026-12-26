import type { Metadata } from "next";
import { SITE } from "@/content/site";

/** Per-page title, description, canonical and social tags in one call. */
export function pageMetadata(title: string, description: string, path: string): Metadata {
  // A title that already carries the name is used as written, so it does not appear twice.
  const full = title.includes(SITE.name) ? title : `${title} | ${SITE.name}`;
  return {
    title: { absolute: full },
    description,
    alternates: { canonical: path },
    openGraph: {
      title: full,
      description,
      url: path,
      siteName: SITE.name,
      type: "website",
      images: "/opengraph-image",
    },
  };
}
