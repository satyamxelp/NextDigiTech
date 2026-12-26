import type { Metadata } from "next";
import { ProofStrip } from "@/components/home/proof-strip";
import { BudgetCalculator } from "@/components/home/budget-calculator";
import { GrowthPillars } from "@/components/home/growth-pillars";
import { Hero } from "@/components/home/hero";
import { CaseStudyCards } from "@/components/sections/case-study-cards";
import { Faq } from "@/components/sections/faq";
import { FinalCta } from "@/components/sections/final-cta";
import { IndustryCards } from "@/components/sections/industry-cards";
import { PricingCards } from "@/components/sections/pricing-cards";
import { Process } from "@/components/sections/process";
import { ServiceCards } from "@/components/sections/service-cards";
import { TrustStrip } from "@/components/sections/trust-strip";
import { WhyUs } from "@/components/sections/why-us";
import { TestimonialsSection } from "@/components/testimonials/testimonials-section";
import { TrustAndCta } from "@/components/testimonials/trust-and-cta";
import { StrategyTeaser } from "@/components/work/strategy-teaser";
import { ButtonLink } from "@/components/ui/button";
import { Section, SectionHeading } from "@/components/ui/section";
import { SITE } from "@/content/site";
import { getCaseStudies, getPricingPlans, getServices, getSettings, getTestimonials } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { siteUrl } from "@/lib/site-url";

export const metadata: Metadata = pageMetadata(
  "Next Digitech: Digital Marketing Agency in India",
  "Next Digitech helps businesses win more leads with Google Ads, Meta Ads, SEO, websites and automation. Packages from ₹9,999/month. Book a free strategy call.",
  "/",
);

export default async function HomePage() {
  const [services, plans, studies, testimonials, settings] = await Promise.all([
    getServices(),
    getPricingPlans(),
    getCaseStudies(),
    getTestimonials(),
    getSettings(),
  ]);

  const home = `${siteUrl}/`;
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${home}#organization`,
        name: SITE.name,
        alternateName: ["NextDigitech", "NEXT DIGITECH", "nextdigitech.in"],
        url: home,
        foundingDate: SITE.founded,
        address: { "@type": "PostalAddress", addressLocality: SITE.city, addressCountry: "IN" },
        sameAs: [settings.facebook_url, settings.instagram_url, settings.linkedin_url, settings.youtube_url, settings.x_url].filter(Boolean),
        logo: `${siteUrl}/icon.png`,
        description:
          "Next Digitech is a digital marketing and technology agency in India offering Google Ads, Meta Ads, SEO, social media, websites and business automation.",
        telephone: settings.phone || "+91-92679-05099",
        ...(settings.contact_email && { email: settings.contact_email }),
        areaServed: SITE.markets.filter((market) => market !== "Worldwide"),
      },
      {
        "@type": "WebSite",
        "@id": `${home}#website`,
        name: SITE.name,
        alternateName: ["NextDigitech", "nextdigitech.in"],
        url: home,
        publisher: { "@id": `${home}#organization` },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        // "<" is escaped so admin-entered settings cannot close the script tag.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />
      <Hero />
      <ProofStrip />
      <TrustStrip />
      <GrowthPillars />
      <BudgetCalculator />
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
      {studies.length === 0 && <StrategyTeaser />}
      <TestimonialsSection fromDatabase={testimonials} />
      <TrustAndCta whatsapp={settings.whatsapp_number} />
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
      <Faq />
      <FinalCta />
    </>
  );
}
