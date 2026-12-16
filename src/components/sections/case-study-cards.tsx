import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { cardClasses, cardHover } from "@/components/ui/card";
import { Reveal } from "@/components/ui/reveal";
import type { CaseStudy } from "@/content/types";

export function DemoBadge() {
  return (
    <span className="rounded-full border border-amber-300/30 bg-amber-300/10 px-2.5 py-0.5 text-[0.65rem] font-semibold tracking-wide text-amber-200 uppercase">
      Sample project
    </span>
  );
}

export function CaseStudyCards({ studies }: { studies: CaseStudy[] }) {
  return (
    <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {studies.map((study, i) => (
        <li key={study.slug}>
          <Reveal delay={(i % 3) * 0.07} className="h-full">
            <article className={`group relative flex h-full flex-col p-6 sm:p-7 ${cardClasses} ${cardHover}`}>
              <div className="flex items-center justify-between gap-3">
                <p className="text-xs font-medium text-brand-300">{study.industry}</p>
                {study.is_demo && <DemoBadge />}
              </div>
              <h3 className="mt-4 text-xl leading-snug font-semibold">{study.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-400">{study.summary}</p>
              <dl className="mt-6 grid grid-cols-3 gap-3 border-t border-white/[0.08] pt-5">
                {study.metrics.slice(0, 3).map((metric) => (
                  <div key={metric.label} className="flex flex-col-reverse justify-end">
                    <dt className="mt-1 text-[0.7rem] leading-4 text-slate-500">{metric.label}</dt>
                    <dd className="text-lg font-semibold text-white">{metric.value}</dd>
                  </div>
                ))}
              </dl>
              {study.is_demo && <p className="mt-3 text-[0.7rem] text-slate-500">Illustrative targets, not client results.</p>}
              <Link href={`/case-studies/${study.slug}`} className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-medium text-brand-300 after:absolute after:inset-0 after:rounded-3xl">
                View project <span className="sr-only">: {study.title}</span>
                <ArrowRight className="size-4 transition group-hover:translate-x-1" aria-hidden />
              </Link>
            </article>
          </Reveal>
        </li>
      ))}
    </ul>
  );
}
