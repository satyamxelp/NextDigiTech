import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";

export function FinalCta({ title = "Ready to Grow Your Business?" }: { title?: string }) {
  return (
    <Section>
      <Reveal>
        <div className="bg-gradient-brand rounded-2xl px-6 py-10 text-center sm:px-16 lg:py-12">
          <h2 className="mx-auto max-w-2xl text-3xl font-semibold text-[#fff] sm:text-4xl">{title}</h2>
          <p className="mx-auto mt-4 max-w-xl text-[#fff]">
            A free audit: we look at where you are, where you want to be and what it would take.
          </p>
          <Link href="/contact?intent=consultation" className="mt-7 inline-flex h-12 items-center gap-2 rounded-full bg-[#fff] px-6 text-[0.9375rem] font-semibold text-[#6d28d9] transition hover:-translate-y-0.5">
            Book a Free Audit <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>
      </Reveal>
    </Section>
  );
}
