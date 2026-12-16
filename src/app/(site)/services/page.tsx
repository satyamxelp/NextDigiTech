import { ArrowRight, Check } from "lucide-react";
import { ServiceVisual } from "@/components/illustrations/service-visual";
import { FinalCta } from "@/components/sections/final-cta";
import { Process } from "@/components/sections/process";
import { ButtonLink } from "@/components/ui/button";
import { IconTile } from "@/components/ui/icon";
import { Reveal } from "@/components/ui/reveal";
import { Container, PageHero } from "@/components/ui/section";
import { getServices } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "Services",
  "Performance marketing, SEO, social media, website development and business automation from NEXT DIGITECH.",
  "/services",
);

export default async function ServicesPage() {
  const services = await getServices();
  return (
    <>
      <PageHero eyebrow="Services" title="One team for your whole growth system" description="Attract the right people, give them a clear reason to enquire, and follow up before they go elsewhere.">
        {services.map((service) => (
          <ButtonLink key={service.slug} href={`#${service.slug}`} variant="secondary" size="sm">
            {service.title}
          </ButtonLink>
        ))}
      </PageHero>
      {services.map((service, i) => (
        <section key={service.slug} id={service.slug} className="scroll-mt-20 border-b border-white/[0.07] py-16 sm:py-24">
          <Container className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <Reveal>
              <IconTile name={service.icon} />
              <h2 className="mt-5 text-3xl font-semibold">{service.title}</h2>
              <p className="mt-4 leading-7 text-slate-400">{service.description}</p>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {service.features.map((feature) => (
                  <li key={feature.title} className="flex gap-2.5 text-sm text-slate-200">
                    <Check className="mt-0.5 size-4 shrink-0 text-brand-400" aria-hidden />
                    {feature.title}
                  </li>
                ))}
              </ul>
              <ButtonLink href={`/services/${service.slug}`} variant="secondary" className="mt-8">
                Learn More <span className="sr-only">about {service.title}</span>
                <ArrowRight className="size-4" aria-hidden />
              </ButtonLink>
            </Reveal>
            <Reveal delay={0.08} className={i % 2 ? "lg:order-first" : ""}>
              <ServiceVisual kind={service.icon} />
            </Reveal>
          </Container>
        </section>
      ))}
      <Process />
      <FinalCta />
    </>
  );
}
