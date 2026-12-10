import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProjectImages } from "@/components/gallery/ProjectImages";
import { ProjectNavigation } from "@/components/gallery/ProjectNavigation";
import { TechnicalMetadata } from "@/components/ui/TechnicalMetadata";
import {
  getAdjacentProjects,
  getProject,
  projects,
} from "@/data/projects";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) {
    return { title: "Project not found" };
  }

  return {
    title: project.title,
    description: project.description,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: {
      title: `${project.title} — JASTRZAB`,
      description: project.description,
      type: "article",
      images: [
        {
          url: project.coverImage,
          width: 1248,
          height: 832,
          alt: project.description,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} — JASTRZAB`,
      description: project.description,
      images: [project.coverImage],
    },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) notFound();

  const adjacent = getAdjacentProjects(project.slug);
  const previous = adjacent.previous ?? project;
  const next = adjacent.next ?? project;

  return (
    <article>
      <header className="shell pt-6 md:pt-10">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-3">
          <Link
            href="/work"
            className="link-quiet font-mono text-[10px] tracking-[0.16em] uppercase"
          >
            ← ALL WORK
          </Link>
          <span className="label">
            {project.number} / ARCHIVE / {project.year}
          </span>
        </div>

        <div className="mt-10 grid gap-10 md:mt-14 md:grid-cols-12">
          <div className="md:col-span-8">
            <h1 className="display text-[clamp(2.5rem,7.6vw,7rem)]">
              {project.title}
            </h1>
            <p className="mt-8 max-w-2xl text-base leading-relaxed text-muted md:text-xl md:leading-relaxed">
              {project.description}
            </p>
          </div>

          <div className="md:col-span-4 md:col-start-9">
            <TechnicalMetadata
              rows={[
                { label: "PROJECT", value: project.number },
                { label: "CATEGORY", value: project.category },
                { label: "YEAR", value: project.year },
                { label: "LOCATION", value: project.location },
                {
                  label: "FRAMES",
                  value: String(project.images.length).padStart(2, "0"),
                },
              ]}
            />
            <div className="mt-8 space-y-4">
              {project.statement.map((paragraph) => (
                <p
                  key={paragraph.slice(0, 24)}
                  className="text-sm leading-relaxed text-muted"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </div>
      </header>

      <div className="shell mt-16 md:mt-24">
        <ProjectImages images={project.images} title={project.title} />
      </div>

      {projects.length > 1 && (
        <ProjectNavigation previous={previous} next={next} />
      )}
    </article>
  );
}
