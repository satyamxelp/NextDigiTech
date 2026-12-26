import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Section, SectionHeading } from "@/components/ui/section";
import { LeadFunnel } from "./lead-funnel";

const PILLARS = [
  { title: "Strategy", points: ["Account and website audit", "Clear goals and cost per lead targets", "Competitor and keyword research"] },
  { title: "Creative and content", points: ["Ad copy and creative ideas", "Social media content", "Landing pages that match each ad"] },
  { title: "Acquisition", points: ["Google Search, Display and Shopping", "Facebook and Instagram ads", "Remarketing to past visitors"] },
  { title: "Retention", points: ["WhatsApp follow-up flows", "Email reminders", "CRM so no lead is forgotten"] },
];

const PATHS = [
  {
    title: "For online stores and D2C brands",
    text: "More orders from people ready to buy, with tracking that shows what each sale cost.",
    href: "/shopify-development",
    link: "Shopify development",
  },
  {
    title: "For lead-based businesses",
    text: "Enquiries for real estate, clinics, coaching and local services, followed up quickly.",
    href: "/lead-generation-agency",
    link: "Lead generation",
  },
];

export function GrowthPillars() {
  return (
    <Section>
      <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
        <SectionHeading
          eyebrow="Acquire, scale and retain"
          title="Spending on ads but not growing?"
          description="The problem is often not one ad. It can be the offer, the landing page, the tracking or the follow-up. We check all of them."
        />
        <LeadFunnel />
      </div>
      <ul className="mt-8 mb-6 grid grid-cols-2 gap-x-4 gap-y-5 lg:grid-cols-4">
        {PILLARS.map((pillar) => (
          <li key={pillar.title} className="border-t-2 border-brand-600 pt-4">
            <h3 className="text-lg font-semibold">{pillar.title}</h3>
            <ul className="mt-3 space-y-1.5 text-sm leading-6 text-slate-400">
              {pillar.points.map((point) => <li key={point}>{point}</li>)}
            </ul>
          </li>
        ))}
      </ul>
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        {PATHS.map((path) => (
          <Card key={path.title} className="!p-5">
            <h3 className="text-xl font-semibold">{path.title}</h3>
            <p className="mt-3 text-sm leading-6 text-slate-400">{path.text}</p>
            <ButtonLink href={path.href} variant="secondary" className="mt-3">
              {path.link} <ArrowRight className="size-4" aria-hidden />
            </ButtonLink>
          </Card>
        ))}
      </div>
      <div className="mt-6 text-center max-sm:hidden">
        <ButtonLink href="/contact?intent=consultation" size="lg">Book a Free Audit</ButtonLink>
      </div>
    </Section>
  );
}
