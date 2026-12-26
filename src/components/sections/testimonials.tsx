import { Quote } from "lucide-react";
import { cardClasses } from "@/components/ui/card";
import { Reveal } from "@/components/ui/reveal";
import { Section, SectionHeading } from "@/components/ui/section";
import type { Testimonial } from "@/content/types";

const PROMISES = [
  { title: "A clear monthly report", text: "What was done, what it cost and what we will change next, in plain words." },
  { title: "Your accounts stay yours", text: "You keep ownership of your ad accounts, website and data." },
  { title: "A free audit first", text: "We look at your ads and website before you decide to pay for anything." },
];

export function Testimonials({ testimonials }: { testimonials: Testimonial[] }) {
  // Until there are real reviews, say what we commit to instead of showing an empty box.
  if (!testimonials.length)
    return (
      <Section className="border-t border-white/[0.07]">
        <SectionHeading eyebrow="Our commitment" title="What you can expect from us" />
        <ul className="grid gap-4 md:grid-cols-3">
          {PROMISES.map((promise) => (
            <li key={promise.title} className={`p-7 ${cardClasses}`}>
              <h3 className="text-lg font-semibold">{promise.title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-400">{promise.text}</p>
            </li>
          ))}
        </ul>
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
