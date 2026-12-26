import type { Metadata } from "next";
import { Hero } from "@/components/home/hero";
import { CaseStudyCards } from "@/components/sections/case-study-cards";
import { Faq } from "@/components/sections/faq";
import { FinalCta } from "@/components/sections/final-cta";
import { IndustryCards } from "@/components/sections/industry-cards";
import { PricingCards } from "@/components/sections/pricing-cards";
import { Process } from "@/components/sections/process";
import { ServiceCards } from "@/components/sections/service-cards";
import { Testimonials } from "@/components/sections/testimonials";
import { TrustStrip } from "@/components/sections/trust-strip";
import { WhyUs } from "@/components/sections/why-us";
import { ButtonLink } from "@/components/ui/button";
import { Section, SectionHeading } from "@/components/ui/section";
import { SITE } from "@/content/site";
import { getCaseStudies, getPricingPlans, getServices, getSettings, getTestimonials } from "@/lib/content";
import { siteUrl } from "@/lib/site-url";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default async function HomePage() {
  const [services, plans, studies, testimonials, settings] = await Promise.all([
    getServices(),
    getPricingPlans(),
    getCaseStudies(),
    getTestimonials(),
    getSettings(),
  ]);

  const organization = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: SITE.name,
    description: SITE.description,
    url: siteUrl,
    logo: `${siteUrl}/icon.png`,
    areaServed: SITE.markets,
    ...(settings.contact_email && { email: settings.contact_email }),
    ...(settings.phone && { telephone: settings.phone }),
  };

  return (
    <>
      <script
        type="application/ld+json"
        // "<" is escaped so admin-entered settings cannot close the script tag.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organization).replace(/</g, "\\u003c") }}
      />
      <Hero />
      <TrustStrip />
      <Section id="services">
        <SectionHeading eyebrow="Services" title="Everything it takes to win customers online" description="Use one service or the whole system. Each is built to feed the next." />
        <ServiceCards services={services} />
      </Section>
      <WhyUs />
      <Process />
      <Section>
        <SectionHeading eyebrow="Industries we serve" title="Strategy shaped around how you sell" />
        <IndustryCards />
      </Section>
      {studies.length > 0 && (
        <Section className="border-t border-white/[0.07]">
          <SectionHeading eyebrow="Case studies" title="How we would approach it" description="Sample projects that show our thinking. They are demonstrations, not claims about past client results." />
          <CaseStudyCards studies={studies.slice(0, 3)} />
          <div className="mt-8 text-center">
            <ButtonLink href="/case-studies" variant="secondary">View all case studies</ButtonLink>
          </div>
        </Section>
      )}
      {plans.length > 0 && (
        <Section className="border-t border-white/[0.07] bg-ink-900/40">
          <SectionHeading align="center" eyebrow="Pricing" title="Straightforward monthly packages" />
          <PricingCards plans={plans} />
        </Section>
      )}
      <Testimonials testimonials={testimonials} />
      <Faq />
      <FinalCta />
    </>
  );
}
