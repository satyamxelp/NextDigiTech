import { CaseStudyCards } from "@/components/sections/case-study-cards";
import { FinalCta } from "@/components/sections/final-cta";
import { PageHero, Section } from "@/components/ui/section";
import { StrategyList } from "@/components/work/strategy-list";
import { TrackView } from "@/components/work/track-view";
import { getCaseStudies } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "Case Studies and Campaign Strategies",
  "Campaign strategies for real estate, dental clinics, e-commerce, coaching and local businesses. Demonstrations are clearly labelled.",
  "/case-studies",
);

export default async function CaseStudiesPage() {
  const studies = await getCaseStudies();
  return (
    <>
      <TrackView event="case_study_view" item="case-studies" />
      <PageHero eyebrow="Case studies" title="The thinking behind the work" description="Demonstration strategies show our approach. Client results appear only when they are real and shared with permission." />
      {studies.length > 0 && (
        <Section>
          <CaseStudyCards studies={studies} />
        </Section>
      )}
      <Section>
        <StrategyList />
      </Section>
      <FinalCta />
    </>
  );
}
