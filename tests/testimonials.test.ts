import { describe, expect, it } from "vitest";
import { TESTIMONIALS, type ClientTestimonial } from "@/content/testimonials";
import { averageRating, visibleTestimonials } from "@/lib/testimonials";

const real: ClientTestimonial = { id: "r", clientName: "A Client", review: "Good work.", rating: 4, isPublished: true, isSample: false, displayOrder: 1 };

describe("testimonials", () => {
  it("never shows samples in production, even if someone marks them published", () => {
    const forced = TESTIMONIALS.map((item) => ({ ...item, isPublished: true }));
    expect(visibleTestimonials(forced, true).filter((item) => item.isSample)).toEqual([]);
    expect(TESTIMONIALS.filter((item) => item.isSample).every((item) => !item.isPublished && !item.rating)).toBe(true);
  });

  it("shows genuine reviews only once published", () => {
    expect(visibleTestimonials([real, { ...real, id: "draft", isPublished: false }], true)).toEqual([real]);
  });

  it("averages genuine ratings only", () => {
    expect(averageRating([real, { ...real, rating: 5 }, { ...real, rating: 1, isSample: true }])).toBe(4.5);
    expect(averageRating([])).toBeNull();
  });
});
