import { Plus } from "lucide-react";
import Link from "next/link";
import { Eyebrow, Section } from "@/components/ui/section";
import { FAQS } from "@/content/site";

export function Faq() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };

  return (
    <Section className="border-t border-white/[0.07]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div>
          <Eyebrow>FAQ</Eyebrow>
          <h2 className="text-3xl font-semibold sm:text-[2.5rem] sm:leading-[1.15]">Questions, answered</h2>
          <p className="mt-4 text-slate-400">
            Anything else? <Link href="/contact" className="text-brand-300 underline underline-offset-4 hover:text-white">Ask us directly</Link>.
          </p>
        </div>
        <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
          {FAQS.map((faq) => (
            <details key={faq.question} name="faq" className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-base font-medium text-white [&::-webkit-details-marker]:hidden">
                {faq.question}
                <Plus className="size-5 shrink-0 text-slate-500 transition duration-200 group-open:rotate-45" aria-hidden />
              </summary>
              <p className="pr-10 pb-5 text-sm leading-7 text-slate-400">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </Section>
  );
}
