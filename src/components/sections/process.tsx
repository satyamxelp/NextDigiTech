import { LineArt } from "@/components/illustrations/line-art";
import { Reveal } from "@/components/ui/reveal";
import { Section, SectionHeading } from "@/components/ui/section";
import { PROCESS_STEPS } from "@/content/site";

const ART = ["goals", "roadmap", "campaigns", "tests", "report"];

export function Process() {
  return (
    <Section className="border-t border-white/[0.07] bg-ink-900/40">
      <SectionHeading eyebrow="Our process" title="A clear path from first call to growth" description="Five stages, each with a defined output, so you always know where things stand." />
      <ol className="grid gap-5 min-[56.25rem]:grid-cols-5 min-[56.25rem]:gap-4">
        {PROCESS_STEPS.map((step, i) => (
          <li key={step.title}>
            <Reveal delay={i * 0.08} className="relative h-full border-l border-line pl-6 min-[56.25rem]:border-t min-[56.25rem]:border-l-0 min-[56.25rem]:pt-6 min-[56.25rem]:pl-0">
              <span aria-hidden className="absolute top-0 -left-[5px] size-2.5 rounded-full bg-brand-600 min-[56.25rem]:-top-[5px] min-[56.25rem]:left-0" />
              <p className="font-mono text-xs text-brand-300">0{i + 1}</p>
              <h3 className="mt-2 text-base font-semibold">{step.title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-400">{step.description}</p>
              <LineArt name={ART[i] ?? "report"} className="mt-3 h-10 w-16 max-sm:hidden" />
              <p className="mt-2 text-xs text-slate-500">Output: {step.output}</p>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
