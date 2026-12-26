import { Faq } from "@/components/sections/faq";
import { FinalCta } from "@/components/sections/final-cta";
import { PricingCards } from "@/components/sections/pricing-cards";
import { PageHero, Section } from "@/components/ui/section";
import { getPricingPlans } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "Digital Marketing Packages and Prices: Next Digitech",
  "Monthly digital marketing packages from ₹9,999. Compare Essential, Scale and Complete plans. Ad budget and taxes are separate.",
  "/pricing",
);

export default async function PricingPage() {
  const plans = await getPricingPlans();
  return (
    <>
      <PageHero eyebrow="Pricing" title="Clear monthly packages" description="Pick a starting point. If your needs do not fit one, we will scope a plan around them, including for businesses billed outside India." />
      <Section>
        {plans.length ? <PricingCards plans={plans} /> : <p className="text-slate-400">Ask us for a tailored quote.</p>}
      </Section>
      <Faq />
      <FinalCta title="Not sure which plan fits?" />
    </>
  );
}
