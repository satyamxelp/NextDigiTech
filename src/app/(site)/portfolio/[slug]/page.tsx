import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FinalCta } from "@/components/sections/final-cta";
import { Stars } from "@/components/ui/stars";
import { cardClasses } from "@/components/ui/card";
import { PageHero, Section } from "@/components/ui/section";
import { DemoTag } from "@/components/work/demo-tag";
import { ProjectVisual } from "@/components/work/project-card";
import { TrackView } from "@/components/work/track-view";
import { getProject, PROJECTS } from "@/content/work";
import { pageMetadata } from "@/lib/seo";

export const dynamicParams = false;
export const generateStaticParams = () => PROJECTS.map(({ slug }) => ({ slug }));

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) return {};
  const metadata = pageMetadata(project.name, project.description, `/portfolio/${project.slug}`);
  // Short demonstration pages are for visitors, not for search results.
  return project.isDemo ? { ...metadata, robots: { index: false, follow: true } } : metadata;
}

function List({ title, items }: { title: string; items: string[] }) {
  return (
    <div className={`p-6 ${cardClasses}`}>
      <h2 className="text-lg font-semibold">{title}</h2>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-slate-400">
        {items.map((item) => <li key={item}>{item}</li>)}
      </ul>
    </div>
  );
}

export default async function ProjectPage({ params }: Props) {
  const project = getProject((await params).slug);
  if (!project) notFound();
  return (
    <>
      <TrackView event="portfolio_view" item={project.slug} />
      <PageHero eyebrow={`${project.category} · ${project.industry}`} title={project.name} description={project.description} />
      <Section>
        <p className="mb-6 flex flex-wrap items-center gap-4">
          {project.isDemo && <DemoTag />}
          {project.rating && !project.isDemo ? <Stars rating={project.rating} /> : null}
          <Link href="/portfolio" className="inline-flex min-h-11 items-center text-sm font-medium text-brand-300">← All projects</Link>
        </p>
        <div className="mb-4 max-w-2xl"><ProjectVisual project={project} /></div>
        <div className="grid gap-4 md:grid-cols-2">
          <List title={project.isDemo ? "What we would do" : "What we did"} items={project.steps} />
          {project.measures.length > 0 && <List title="What we would measure" items={project.measures} />}
          <List title="Services" items={project.services} />
          <List title="Technologies" items={project.technologies} />
          {project.outcomes && !project.isDemo && <List title="Verified outcomes" items={project.outcomes} />}
        </div>
      </Section>
      <FinalCta />
    </>
  );
}
