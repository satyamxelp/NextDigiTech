import { Check } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { cardClasses } from "@/components/ui/card";
import { Reveal } from "@/components/ui/reveal";
import type { PricingPlan } from "@/content/types";
import { formatInr } from "@/lib/format";

export function PricingCards({ plans }: { plans: PricingPlan[] }) {
  return (
    <>
      <ul className="grid gap-4 lg:grid-cols-3">
        {plans.map((plan, i) => (
          <li key={plan.name}>
            <Reveal delay={i * 0.07} className="h-full">
              <article className={`relative flex h-full flex-col p-7 ${cardClasses} ${plan.highlighted ? "!border-brand-400/50 shadow-[0_30px_80px_-40px_rgb(124_58_237/0.7)]" : ""}`}>
                {plan.highlighted && (
                  <p className="absolute -top-3 left-7 rounded-full bg-gradient-brand px-3 py-1 text-xs font-medium text-white">Most popular</p>
                )}
                <h3 className="text-lg font-semibold">{plan.name}</h3>
                <p className="mt-2 min-h-12 text-sm leading-6 text-slate-400">{plan.description}</p>
                <p className="mt-5 text-xs text-slate-400">Starting from</p>
                <p className="mt-1 flex items-baseline gap-1.5">
                  <span className="text-4xl font-semibold tracking-tight text-white">{formatInr(plan.price_inr)}</span>
                  <span className="text-sm text-slate-500">/month</span>
                </p>
                <ul className="mt-7 mb-8 space-y-3 border-t border-white/[0.08] pt-7">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex gap-3 text-sm text-slate-300">
                      <Check className="mt-0.5 size-4 shrink-0 text-brand-400" aria-hidden />
                      {feature}
                    </li>
                  ))}
                </ul>
                <ButtonLink href={`/contact?plan=${encodeURIComponent(plan.name)}`} variant={plan.highlighted ? "primary" : "secondary"} size="lg" className="mt-auto">
                  Choose {plan.name}
                </ButtonLink>
              </article>
            </Reveal>
          </li>
        ))}
      </ul>
      <p className="mt-6 text-center text-sm text-slate-500">
        Advertising budget is separate and paid directly to the ad platforms. Prices are in Indian rupees and exclude applicable taxes.
      </p>
    </>
  );
}
