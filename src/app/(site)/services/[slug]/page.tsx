import { ArrowRight, Check } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ServiceVisual } from "@/components/illustrations/service-visual";
import { FinalCta } from "@/components/sections/final-cta";
import { ButtonLink } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Reveal } from "@/components/ui/reveal";
import { PageHero, Section, SectionHeading } from "@/components/ui/section";
import { getService, getServices } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getServices()).map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = await getService((await params).slug);
  return service ? pageMetadata(service.title, service.summary, `/services/${service.slug}`) : {};
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const services = await getServices();
  const service = services.find((item) => item.slug === slug);
  if (!service) notFound();

  return (
    <>
      <PageHero eyebrow="Service" title={service.title} description={service.summary}>
        <ButtonLink href={`/contact?service=${encodeURIComponent(service.title)}`} size="lg">
          Get a proposal <ArrowRight className="size-4" aria-hidden />
        </ButtonLink>
        <ButtonLink href="/pricing" variant="secondary" size="lg">See pricing</ButtonLink>
      </PageHero>
      <Section>
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl font-semibold">How we work on it</h2>
            <p className="mt-5 text-lg leading-8 text-slate-400">{service.description}</p>
          </div>
          <ServiceVisual kind={service.icon} />
        </div>
      </Section>
      <Section className="!pt-0">
        <SectionHeading eyebrow="What's included" title={`${service.title} in detail`} />
        <ul className="grid gap-4 sm:grid-cols-2">
          {service.features.map((feature, i) => (
            <li key={feature.title}>
              <Reveal delay={(i % 2) * 0.07} className="h-full">
                <Card className="h-full">
                  <h3 className="text-lg font-semibold">{feature.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-slate-400">{feature.description}</p>
                </Card>
              </Reveal>
            </li>
          ))}
        </ul>
        {service.deliverables.length > 0 && (
          <div className="mt-12 rounded-3xl border border-white/[0.08] bg-ink-900 p-7 sm:p-10">
            <h2 className="text-xl font-semibold">What you receive</h2>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2">
              {service.deliverables.map((item) => (
                <li key={item} className="flex gap-3 text-sm text-slate-300">
                  <Check className="mt-0.5 size-4 shrink-0 text-brand-400" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        )}
        <nav aria-label="Other services" className="mt-12">
          <h2 className="text-sm font-semibold text-slate-400">Other services</h2>
          <ul className="mt-4 flex flex-wrap gap-3">
            {services.filter((item) => item.slug !== slug).map((item) => (
              <li key={item.slug}>
                <Link href={`/services/${item.slug}`} className="inline-block rounded-full border border-white/10 px-4 py-2 text-sm text-slate-300 transition hover:border-white/30 hover:text-white">
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </Section>
      <FinalCta />
    </>
  );
}
