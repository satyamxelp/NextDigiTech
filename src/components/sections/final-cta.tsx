import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";

export function FinalCta({ title = "Ready to Grow Your Business?" }: { title?: string }) {
  return (
    <Section>
      <Reveal>
        <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-ink-800 px-6 py-16 text-center sm:px-16 sm:py-20">
          <div aria-hidden className="absolute inset-0 bg-grid [mask-image:radial-gradient(60%_80%_at_50%_100%,#000,transparent)]" />
          <div aria-hidden className="live-breathe absolute -bottom-40 left-1/2 h-72 w-[40rem] -translate-x-1/2 rounded-full bg-brand-500/30 blur-[100px]" />
          <div className="relative">
            <h2 className="mx-auto max-w-2xl text-3xl font-semibold sm:text-5xl sm:leading-[1.12]">{title}</h2>
            <p className="mx-auto mt-4 max-w-xl text-slate-400">
              A free strategy call: we look at where you are, where you want to be and what it would take.
            </p>
            <ButtonLink href="/contact?intent=consultation" size="lg" className="mt-8">
              Let&apos;s Talk About Your Growth <ArrowRight className="size-4" aria-hidden />
            </ButtonLink>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
