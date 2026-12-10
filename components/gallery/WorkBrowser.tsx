"use client";

import { useMemo, useState } from "react";
import type { Project } from "@/data/projects";
import { CATEGORIES } from "@/data/projects";
import {
  CategoryFilter,
  type FilterValue,
} from "@/components/gallery/CategoryFilter";
import { EditorialGrid } from "@/components/gallery/EditorialGrid";
import { pad } from "@/lib/utils";

export function WorkBrowser({ projects }: { projects: Project[] }) {
  const [category, setCategory] = useState<FilterValue>("ALL");

  const counts = useMemo(() => {
    const next: Record<string, number> = { ALL: projects.length };
    for (const item of CATEGORIES) {
      next[item] = projects.filter((project) => project.category === item).length;
    }
    return next;
  }, [projects]);

  const filtered = useMemo(
    () =>
      category === "ALL"
        ? projects
        : projects.filter((project) => project.category === category),
    [category, projects],
  );

  return (
    <div>
      <div className="mt-8 flex flex-col gap-4 border-y border-line py-4 md:flex-row md:items-center md:justify-between">
        <CategoryFilter value={category} onChange={setCategory} counts={counts} />
        <p className="label shrink-0" aria-live="polite">
          {pad(filtered.length)} / {pad(projects.length)} PROJECTS
        </p>
      </div>

      <div className="mt-12 md:mt-20">
        <EditorialGrid projects={filtered} composed={category !== "ALL"} />
      </div>

      {filtered.length === 0 && (
        <p className="label py-16 text-center">
          NO WORK IN THIS CATEGORY YET.
        </p>
      )}
    </div>
  );
}
