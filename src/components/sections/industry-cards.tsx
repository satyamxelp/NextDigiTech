"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useState, type KeyboardEvent } from "react";
import { LineArt } from "@/components/illustrations/line-art";
import { cardClasses } from "@/components/ui/card";
import { INDUSTRIES } from "@/content/site";

/** One industry at a time. Every panel is in the page, so all of the text can still be indexed. */
export function IndustryCards() {
  const [active, setActive] = useState(0);

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const step = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    event.preventDefault();
    const next = (active + step + INDUSTRIES.length) % INDUSTRIES.length;
    setActive(next);
    document.getElementById(`tab-${INDUSTRIES[next]!.slug}`)?.focus();
  }

  return (
    <div>
      <div role="tablist" aria-label="Industries" onKeyDown={onKeyDown} className="flex flex-wrap gap-2">
        {INDUSTRIES.map((industry, i) => (
          <button
            key={industry.slug}
            id={`tab-${industry.slug}`}
            type="button"
            role="tab"
            aria-selected={i === active}
            aria-controls={`panel-${industry.slug}`}
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            className={`min-h-11 rounded-full border px-4 text-sm font-medium transition ${i === active ? "border-brand-600 bg-brand-600 text-[#fff]" : "border-line bg-ink-900 text-slate-300 hover:border-brand-400/40"}`}
          >
            {industry.title}
          </button>
        ))}
      </div>
      {INDUSTRIES.map((industry, i) => (
        <div key={industry.slug} id={`panel-${industry.slug}`} role="tabpanel" aria-labelledby={`tab-${industry.slug}`} hidden={i !== active} className={`mt-4 p-6 sm:p-8 ${cardClasses}`}>
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-8">
            <LineArt name={industry.slug} className="h-20 w-32 shrink-0" />
            <div>
              <h3 className="text-xl font-semibold">{industry.title}</h3>
              <p className="mt-2 leading-7 text-slate-400">{industry.summary}</p>
              <Link href={`/industries#${industry.slug}`} className="mt-2 inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-brand-300">
                How we help <span className="sr-only">{industry.title}</span>
                <ArrowRight className="size-4" aria-hidden />
              </Link>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
