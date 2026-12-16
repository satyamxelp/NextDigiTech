import { CaseStudyCards } from "@/components/sections/case-study-cards";
import { FinalCta } from "@/components/sections/final-cta";
import { PageHero, Section } from "@/components/ui/section";
import { getCaseStudies } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "Case Studies",
  "How NEXT DIGITECH approaches lead generation, local SEO and e-commerce growth.",
  "/case-studies",
);

export default async function CaseStudiesPage() {
  const studies = await getCaseStudies();
  const hasDemo = studies.some((study) => study.is_demo);
  return (
    <>
      <PageHero eyebrow="Case studies" title="The thinking behind the work" description={hasDemo ? "Projects marked “Sample project” are demonstrations of our approach. Their figures are illustrative and are not results achieved for a client." : "A closer look at the problems we have worked on and how we approached them."} />
      <Section>
        {studies.length ? <CaseStudyCards studies={studies} /> : <p className="text-slate-400">Case studies are coming soon.</p>}
      </Section>
      <FinalCta />
    </>
  );
}
