"use client";

import { ArrowRight } from "lucide-react";
import { useState } from "react";
import { ButtonLink } from "@/components/ui/button";
import { Section, SectionHeading } from "@/components/ui/section";
import { formatInr } from "@/lib/format";

/** A range based on the sample report's cost per lead, ₹300 to ₹500. */
export function BudgetCalculator() {
  const [budget, setBudget] = useState(35000);
  const low = Math.floor(budget / 500);
  const high = Math.floor(budget / 300);

  return (
    <Section className="border-t border-white/[0.07]">
      <SectionHeading align="center" eyebrow="Budget calculator" title="What could your budget bring?" />
      <div className="mx-auto max-w-3xl rounded-3xl border border-white/10 bg-ink-900 p-6 shadow-[0_18px_45px_-30px_rgb(109_40_217/0.45)] sm:p-10">
        <label htmlFor="budget-range" className="flex flex-wrap items-baseline justify-between gap-2 text-slate-300">
          Monthly ad budget
          <span className="text-3xl font-semibold text-white tabular-nums">{formatInr(budget)}</span>
        </label>
        <input
          id="budget-range"
          type="range"
          min={10000}
          max={200000}
          step={5000}
          value={budget}
          onChange={(event) => setBudget(Number(event.target.value))}
          aria-valuetext={`${formatInr(budget)} a month`}
          className="mt-4 h-8 w-full accent-brand-600"
        />
        <p className="flex justify-between text-xs text-slate-400"><span>₹10,000</span><span>₹2,00,000</span></p>
        <p aria-live="polite" className="mt-8 text-center">
          <strong className="block text-[2.75rem] leading-tight font-semibold text-white tabular-nums lg:text-[4rem]">{low}–{high}</strong>
          <span className="text-slate-300">estimated leads a month</span>
        </p>
        <p className="mt-4 text-center text-sm text-slate-400">Illustrative estimate based on our sample report. Actual results vary.</p>
        <div className="mt-6 text-center">
          <ButtonLink href="/contact?intent=consultation" size="lg">
            Book a Free Audit <ArrowRight className="size-4" aria-hidden />
          </ButtonLink>
        </div>
      </div>
    </Section>
  );
}
