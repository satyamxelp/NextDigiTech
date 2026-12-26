import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { cardClasses, cardHover } from "@/components/ui/card";
import { LineArt } from "@/components/illustrations/line-art";
import { Reveal } from "@/components/ui/reveal";
import { INDUSTRIES } from "@/content/site";

export function IndustryCards() {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
      {INDUSTRIES.map((industry, i) => (
        <li key={industry.slug} className="sm:last:col-span-2 lg:last:col-span-1">
          <Reveal delay={i * 0.05} className="h-full">
            <article className={`group relative flex h-full flex-col p-6 ${cardClasses} ${cardHover}`}>
              <LineArt name={industry.slug} className="h-16 w-24" />
              <h3 className="mt-5 text-base font-semibold">{industry.title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-400">{industry.summary}</p>
              <Link href={`/industries#${industry.slug}`} className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-medium text-brand-300 after:absolute after:inset-0 after:rounded-3xl">
                How we help <span className="sr-only">{industry.title}</span>
                <ArrowRight className="size-4 transition group-hover:translate-x-1" aria-hidden />
              </Link>
            </article>
          </Reveal>
        </li>
      ))}
    </ul>
  );
}
