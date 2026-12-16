import { Check, Info } from "lucide-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DemoBadge } from "@/components/sections/case-study-cards";
import { FinalCta } from "@/components/sections/final-cta";
import { Card } from "@/components/ui/card";
import { PageHero, Section } from "@/components/ui/section";
import { getCaseStudies } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

const find = async (slug: string) => (await getCaseStudies()).find((study) => study.slug === slug);

export async function generateStaticParams() {
  return (await getCaseStudies()).map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const study = await find((await params).slug);
  if (!study) return {};
  return pageMetadata(study.is_demo ? `Sample project: ${study.title}` : study.title, study.summary, `/case-studies/${study.slug}`);
}

export default async function CaseStudyPage({ params }: Props) {
  const study = await find((await params).slug);
  if (!study) notFound();

  return (
    <>
      <PageHero eyebrow={study.industry} title={study.title} description={study.summary}>
        {study.is_demo && <DemoBadge />}
      </PageHero>
      <Section>
        {study.is_demo && (
          <p className="mb-10 flex gap-3 rounded-2xl border border-amber-300/25 bg-amber-300/[0.06] p-4 text-sm leading-6 text-amber-100">
            <Info className="mt-0.5 size-4 shrink-0" aria-hidden />
            This is a sample project written to show how we would approach the problem. The business and figures are not real.
          </p>
        )}
        <dl className="grid gap-4 sm:grid-cols-3">
          {study.metrics.map((metric) => (
            <Card key={metric.label} className="flex flex-col-reverse">
              <dt className="mt-2 text-sm text-slate-400">{metric.label}{study.is_demo && " (illustrative)"}</dt>
              <dd className="text-4xl font-semibold text-white">{metric.value}</dd>
            </Card>
          ))}
        </dl>
        <div className="mt-14 grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-semibold">The challenge</h2>
            <p className="mt-4 leading-7 text-slate-400">{study.challenge}</p>
            <h2 className="mt-10 text-sm font-semibold text-slate-400">Services involved</h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {study.services.map((service) => (
                <li key={service} className="rounded-full border border-white/10 px-3 py-1.5 text-sm text-slate-300">{service}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-2xl font-semibold">The approach</h2>
            <ul className="mt-4 space-y-4">
              {study.approach.map((step) => (
                <li key={step} className="flex gap-3 leading-7 text-slate-300">
                  <Check className="mt-1.5 size-4 shrink-0 text-brand-400" aria-hidden />
                  {step}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>
      <FinalCta title="Facing a similar challenge?" />
    </>
  );
}
