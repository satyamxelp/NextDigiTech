import { Quote } from "lucide-react";
import { cardClasses } from "@/components/ui/card";
import { Reveal } from "@/components/ui/reveal";
import { Section, SectionHeading } from "@/components/ui/section";
import type { Testimonial } from "@/content/types";

export function Testimonials({ testimonials }: { testimonials: Testimonial[] }) {
  if (!testimonials.length)
    return (
      <Section className="border-t border-white/[0.07]">
        <SectionHeading eyebrow="Testimonials" title="What clients say" />
        <div className="rounded-3xl border-2 border-dashed border-white/25 p-8 text-center">
          <p className="text-xs font-semibold tracking-[0.18em] text-slate-400 uppercase">Placeholder</p>
          <p className="mt-3 text-slate-300">Real client reviews will appear here once clients share them.</p>
        </div>
      </Section>
    );
  // Real reviews sort first; once there are any, stop showing placeholders beside them.
  const real = testimonials.filter((t) => !t.is_placeholder);
  const shown = real.length ? real : testimonials;

  return (
    <Section className="border-t border-white/[0.07]">
      <SectionHeading
        eyebrow="Testimonials"
        title="What clients say"
        description={real.length ? undefined : "We only publish genuine reviews. These spaces are placeholders until clients share theirs."}
      />
      <ul className="grid gap-4 md:grid-cols-3">
        {shown.map((item, i) => (
          <li key={i}>
            <Reveal delay={(i % 3) * 0.07} className="h-full">
              <figure className={`flex h-full flex-col p-7 ${cardClasses} ${item.is_placeholder ? "border-dashed" : ""}`}>
                <div className="flex items-center justify-between">
                  <Quote className="size-6 text-brand-400/70" aria-hidden />
                  {item.is_placeholder && (
                    <span className="rounded-full border border-white/15 px-2.5 py-0.5 text-[0.65rem] font-semibold tracking-wide text-slate-400 uppercase">Placeholder</span>
                  )}
                </div>
                <blockquote className={`mt-5 text-sm leading-7 ${item.is_placeholder ? "text-slate-500" : "text-slate-200"}`}>{item.quote}</blockquote>
                <figcaption className="mt-auto pt-6 text-sm">
                  <p className="font-medium text-white">{item.author_name}</p>
                  <p className="text-slate-500">{[item.author_role, item.company].filter(Boolean).join(", ")}</p>
                </figcaption>
              </figure>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
