import type { ClientTestimonial } from "@/content/testimonials";
import type { Testimonial } from "@/content/types";

/** What a visitor may see. Production shows only approved, genuine reviews; samples are for local previews. */
export function visibleTestimonials(list: ClientTestimonial[], production: boolean): ClientTestimonial[] {
  return list
    .filter((item) => (item.isSample ? !production : item.isPublished) && item.review.trim() && item.clientName.trim())
    .sort((a, b) => a.displayOrder - b.displayOrder);
}

/** Average of ratings that real clients gave, or null when there are none. */
export function averageRating(list: ClientTestimonial[]): number | null {
  const ratings = list.filter((item) => !item.isSample && item.isPublished).flatMap((item) => (item.rating ? [item.rating] : []));
  return ratings.length ? Math.round((ratings.reduce((sum, n) => sum + n, 0) / ratings.length) * 10) / 10 : null;
}

/** Reviews entered in the admin panel, in the same shape as the data file. */
export const fromAdmin = (rows: Testimonial[]): ClientTestimonial[] =>
  rows
    .filter((row) => !row.is_placeholder && row.published)
    .map((row, i) => ({
      id: `admin-${i}`,
      clientName: row.author_name,
      designation: row.author_role,
      companyName: row.company,
      review: row.quote,
      isPublished: true,
      isSample: false,
      displayOrder: row.sort_order,
    }));
