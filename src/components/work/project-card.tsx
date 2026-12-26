import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { Stars } from "@/components/ui/stars";
import { ButtonLink } from "@/components/ui/button";
import { cardClasses } from "@/components/ui/card";
import type { Project } from "@/content/work";
import { DemoTag } from "./demo-tag";

/** A real screenshot when there is one; otherwise a plain sketch that cannot be mistaken for one. */
export function ProjectVisual({ project }: { project: Project }) {
  if (project.screenshot && !project.isDemo) {
    return <Image src={project.screenshot} alt={`${project.name} screenshot`} width={800} height={450} className="aspect-video w-full rounded-xl object-cover" />;
  }
  return (
    <div aria-hidden className="flex aspect-video w-full flex-col gap-2 rounded-xl bg-ink-800 p-4">
      <div className="h-2 w-1/3 rounded-full bg-brand-400/50" />
      <div className="h-2 w-2/3 rounded-full bg-brand-400/25" />
      <div className="mt-auto grid grid-cols-3 gap-2">
        {[0, 1, 2].map((i) => <div key={i} className="h-10 rounded-lg border border-line bg-ink-900" />)}
      </div>
      <p className="text-center text-xs font-medium text-slate-400">{project.category}</p>
    </div>
  );
}

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className={`flex h-full flex-col p-5 ${cardClasses}`}>
      <ProjectVisual project={project} />
      <p className="mt-4 flex flex-wrap items-center gap-2 text-xs text-slate-400">
        {project.isDemo ? <DemoTag>Demo concept</DemoTag> : <span className="rounded-full bg-brand-600 px-2.5 py-1 font-medium text-[#fff]">Client project</span>}
        {project.industry}
      </p>
      <h3 className="mt-3 text-lg font-semibold">{project.name}</h3>
      {project.rating && !project.isDemo ? <Stars rating={project.rating} className="mt-2" /> : null}
      <p className="mt-2 text-sm leading-6 text-slate-400">{project.description}</p>
      <p className="mt-3 text-xs text-slate-400"><span className="font-semibold text-white">Services:</span> {project.services.join(", ")}</p>
      <p className="mt-1 mb-5 text-xs text-slate-400"><span className="font-semibold text-white">Tools:</span> {project.technologies.join(", ")}</p>
      {project.outcomes && !project.isDemo && <ul className="mb-5 text-sm text-slate-300">{project.outcomes.map((o) => <li key={o}>{o}</li>)}</ul>}
      <ButtonLink href={`/portfolio/${project.slug}`} variant="secondary" size="sm" className="mt-auto" aria-label={`View project: ${project.name}`}>
        View Project <ArrowRight className="size-4" aria-hidden />
      </ButtonLink>
    </article>
  );
}
