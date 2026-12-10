import Image from "next/image";
import Link from "next/link";
import type { GridPlacement, Project } from "@/data/projects";

export function ProjectCard({
  project,
  placement = project.grid,
}: {
  project: Project;
  placement?: GridPlacement;
}) {
  const sizes = `(min-width: 900px) ${Math.round(
    (placement.span / 12) * 100,
  )}vw, 100vw`;

  return (
    <article>
      <Link
        href={`/work/${project.slug}`}
        className="reveal-color group block focus-visible:outline-offset-4"
        data-cursor="view"
      >
        <div
          className="photo-frame"
          style={{ aspectRatio: placement.ratio }}
        >
          <Image
            src={project.coverImage}
            alt={`${project.title} — ${project.description}`}
            fill
            sizes={sizes}
            loading="lazy"
            className="photo-img"
          />
          <span className="view-tag">
            <span
              className="h-[3px] w-[3px] rounded-full bg-fg"
              aria-hidden
            />
            VIEW
          </span>
        </div>

        <div className="mt-4 flex items-start justify-between gap-6 border-t border-line pt-3">
          <div className="min-w-0">
            <span className="label">{project.number}</span>
            <h3 className="mt-1 truncate text-base font-normal tracking-tight md:text-lg">
              {project.title}
            </h3>
          </div>
          <div className="shrink-0 text-right">
            <span className="label">{project.category}</span>
            <span className="mono mt-1 block text-[10px] text-muted">
              {project.year} / {String(project.images.length).padStart(2, "0")}{" "}
              FRAMES
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}
