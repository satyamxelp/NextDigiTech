import { LineArt } from "@/components/illustrations/line-art";
import { Reveal } from "@/components/ui/reveal";
import { Section, SectionHeading } from "@/components/ui/section";
import { PROCESS_STEPS } from "@/content/site";

const ART = ["goals", "roadmap", "campaigns", "tests", "report"];

export function Process() {
  return (
    <Section className="border-t border-white/[0.07] bg-ink-900/40">
      <SectionHeading eyebrow="Our process" title="A clear path from first call to growth" description="Five stages, each with a defined output, so you always know where things stand." />
      <ol className="grid gap-8 lg:grid-cols-5 lg:gap-5">
        {PROCESS_STEPS.map((step, i) => (
          <li key={step.title}>
            <Reveal delay={i * 0.08} className="relative h-full border-l border-white/10 pl-6 lg:border-t lg:border-l-0 lg:pt-7 lg:pl-0">
              <span aria-hidden className="absolute top-0 -left-[5px] size-2.5 rounded-full bg-gradient-brand lg:-top-[5px] lg:left-0" />
              <p className="font-mono text-xs text-brand-300">0{i + 1}</p>
              <h3 className="mt-2 text-base font-semibold">{step.title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-400">{step.description}</p>
              <LineArt name={ART[i] ?? "report"} className="mt-4 h-14 w-24" />
              <p className="mt-2 text-xs text-slate-500">Output: {step.output}</p>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
