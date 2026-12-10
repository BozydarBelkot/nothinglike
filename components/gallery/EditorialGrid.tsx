"use client";

import type { CSSProperties } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type { GridPlacement, Project } from "@/data/projects";
import { ProjectCard } from "@/components/gallery/ProjectCard";

const EASE = [0.22, 1, 0.36, 1] as const;

/** Editorial rhythm used when a filter changes the number of project slots. */
const FILTERED_PLACEMENTS: GridPlacement[] = [
  { start: 1, span: 7, ratio: "4 / 5" },
  { start: 8, span: 5, ratio: "3 / 4", offset: 72 },
  { start: 2, span: 6, ratio: "1 / 1", offset: 24 },
  { start: 8, span: 5, ratio: "3 / 2" },
  { start: 1, span: 5, ratio: "4 / 5", offset: 48 },
  { start: 7, span: 6, ratio: "16 / 9", offset: 16 },
];

interface EditorialGridProps {
  projects: Project[];
  /** Recompose placements by position instead of project data. */
  composed?: boolean;
}

export function EditorialGrid({ projects, composed = false }: EditorialGridProps) {
  const reducedMotion = useReducedMotion();

  return (
    <div className="editorial-grid">
      <AnimatePresence mode="popLayout" initial={false}>
        {projects.map((project, index) => {
          const placement = composed
            ? FILTERED_PLACEMENTS[index % FILTERED_PLACEMENTS.length]
            : project.grid;

          return (
            <motion.div
              key={project.slug}
              className="edit-item"
              style={
                {
                  "--col-start": placement.start,
                  "--col-span": placement.span,
                  "--offset": `${placement.offset ?? 0}px`,
                } as CSSProperties
              }
              initial={reducedMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              exit={{ opacity: 0, y: -8, transition: { duration: 0.22 } }}
              transition={{ duration: 0.6, ease: EASE }}
            >
              <ProjectCard project={project} placement={placement} />
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
