import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/data/projects";

interface ProjectNavigationProps {
  previous: Project;
  next: Project;
}

export function ProjectNavigation({ previous, next }: ProjectNavigationProps) {
  return (
    <nav
      aria-label="Project navigation"
      className="shell mt-24 border-t border-line pt-0 md:mt-36"
    >
      <div className="grid md:grid-cols-2">
        <Link
          href={`/work/${previous.slug}`}
          className="group relative flex flex-col gap-3 border-b border-line py-8 pr-6 md:border-r md:border-b-0 md:py-12"
        >
          <span className="label">PREVIOUS PROJECT</span>
          <span className="display max-w-[80%] text-[clamp(1.5rem,3vw,2.6rem)]">
            {previous.title}
          </span>
          <span className="mono text-[10px] text-muted">
            {previous.number} / {previous.year}
          </span>
          <span className="pointer-events-none absolute right-6 top-1/2 hidden w-28 -translate-y-1/2 opacity-0 transition-opacity duration-500 group-hover:opacity-100 lg:block">
            <span className="photo-frame block aspect-[4/3]">
              <Image
                src={previous.coverImage}
                alt=""
                fill
                sizes="112px"
                className="object-cover"
              />
            </span>
          </span>
        </Link>

        <Link
          href={`/work/${next.slug}`}
          className="group relative flex flex-col items-start gap-3 py-8 md:items-end md:pl-6 md:py-12 md:text-right"
        >
          <span className="label">NEXT PROJECT</span>
          <span className="display max-w-[80%] text-[clamp(1.5rem,3vw,2.6rem)]">
            {next.title}
          </span>
          <span className="mono text-[10px] text-muted">
            {next.number} / {next.year}
          </span>
          <span className="pointer-events-none absolute left-6 top-1/2 hidden w-28 -translate-y-1/2 opacity-0 transition-opacity duration-500 group-hover:opacity-100 lg:block">
            <span className="photo-frame block aspect-[4/3]">
              <Image
                src={next.coverImage}
                alt=""
                fill
                sizes="112px"
                className="object-cover"
              />
            </span>
          </span>
        </Link>
      </div>
    </nav>
  );
}
