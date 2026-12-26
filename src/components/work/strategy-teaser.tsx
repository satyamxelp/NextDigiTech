import Link from "next/link";
import { cardClasses } from "@/components/ui/card";
import { Section, SectionHeading } from "@/components/ui/section";
import { STRATEGIES } from "@/content/work";
import { DemoTag } from "./demo-tag";

export function StrategyTeaser() {
  return (
    <Section id="strategies">
      <SectionHeading eyebrow="Case studies" title="How we would grow businesses like yours" />
      <ul className="grid gap-4 md:grid-cols-3">
        {STRATEGIES.slice(0, 3).map((item) => (
          <li key={item.slug} className={`p-5 ${cardClasses}`}>
            {item.isDemo && <DemoTag>Demonstration strategy</DemoTag>}
            <h3 className="mt-3 text-lg font-semibold">{item.title}</h3>
            <p className="mt-2 text-sm leading-6 text-slate-400">{item.overview}</p>
            <Link href={`/case-studies#${item.slug}`} className="mt-2 inline-flex min-h-11 items-center text-sm font-medium text-brand-300" aria-label={`Read the strategy: ${item.title}`}>
              Read the strategy →
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}
