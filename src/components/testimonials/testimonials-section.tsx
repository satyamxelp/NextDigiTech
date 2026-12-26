import { Section } from "@/components/ui/section";
import { TESTIMONIALS } from "@/content/testimonials";
import type { Testimonial } from "@/content/types";
import { averageRating, fromAdmin, visibleTestimonials } from "@/lib/testimonials";
import { Carousel } from "./carousel";
import { TestimonialCard } from "./testimonial-card";

/** Renders nothing until there is a genuine, approved review (samples show in local previews only). */
export function TestimonialsSection({ fromDatabase }: { fromDatabase: Testimonial[] }) {
  const all = [...TESTIMONIALS, ...fromAdmin(fromDatabase)];
  const items = visibleTestimonials(all, process.env.NODE_ENV === "production");
  if (!items.length) return null;
  const average = averageRating(all);

  return (
    <Section id="testimonials" className="border-t border-white/[0.07]">
      <header className="mx-auto mb-10 max-w-2xl text-center">
        <p className="mb-4 text-xs font-medium tracking-[0.18em] text-brand-300 uppercase">Client testimonials</p>
        <h2 className="text-3xl font-semibold sm:text-[2.5rem] sm:leading-[1.15]">
          What Our <span className="text-gradient">Clients Say</span> About Us
        </h2>
        <p className="mt-4 leading-7 text-slate-400">
          Discover how businesses across different industries work with Next Digitech to achieve their digital marketing goals.
        </p>
        {average && <p className="mt-3 text-sm font-medium text-white">Average client rating: {average} out of 5</p>}
        {items.some((item) => item.isSample) && (
          <p className="mt-4 text-sm font-medium text-amber-200">Preview only: these are illustrative samples, not real clients.</p>
        )}
      </header>
      <Carousel count={items.length}>
        {items.map((item) => (
          <li key={item.id} className="shrink-0 basis-full snap-start md:basis-[calc((100%-1rem)/2)] lg:basis-[calc((100%-2rem)/3)]">
            <TestimonialCard item={item} />
          </li>
        ))}
      </Carousel>
    </Section>
  );
}
