import { FinalCta } from "@/components/sections/final-cta";
import { PageHero, Section } from "@/components/ui/section";
import { PortfolioGrid } from "@/components/work/portfolio-grid";
import { TrackView } from "@/components/work/track-view";
import { PROJECTS } from "@/content/work";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "Portfolio: Ads, Websites, SEO and Automation",
  "Projects and demonstration concepts across Google Ads, Meta Ads, websites, Shopify, SEO and business automation.",
  "/portfolio",
);

export default function PortfolioPage() {
  return (
    <>
      <TrackView event="portfolio_view" item="portfolio" />
      <PageHero
        eyebrow="Portfolio"
        title="How we build and run the work"
        description={PROJECTS.every((p) => p.isDemo) ? "These are demonstration concepts that show our approach. They are not client projects, and they carry no results." : "Client projects, with demonstration concepts clearly marked."}
      />
      <Section>
        <PortfolioGrid />
      </Section>
      <FinalCta />
    </>
  );
}
