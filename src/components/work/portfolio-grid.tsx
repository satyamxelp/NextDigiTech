"use client";

import { useState } from "react";
import { CATEGORIES, type Category, PROJECTS } from "@/content/work";
import { ProjectCard } from "./project-card";

export function PortfolioGrid() {
  const [filter, setFilter] = useState<Category | "All">("All");
  return (
    <>
      <div role="group" aria-label="Filter projects" className="mb-8 flex flex-wrap gap-2">
        {(["All", ...CATEGORIES] as const).map((category) => (
          <button
            key={category}
            type="button"
            aria-pressed={filter === category}
            onClick={() => setFilter(category)}
            className="min-h-11 rounded-full border border-line bg-ink-900 px-4 text-sm font-medium text-white aria-pressed:border-brand-600 aria-pressed:bg-brand-600 aria-pressed:text-[#fff]"
          >
            {category}
          </button>
        ))}
      </div>
      {/* Every card stays in the page, so search engines and visitors without scripts see them all. */}
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {PROJECTS.map((project) => (
          <li key={project.slug} hidden={filter !== "All" && project.category !== filter}>
            <ProjectCard project={project} />
          </li>
        ))}
      </ul>
    </>
  );
}
