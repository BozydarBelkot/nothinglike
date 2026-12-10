import Link from "next/link";
import { WorkBrowser } from "@/components/gallery/WorkBrowser";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { featuredProjects } from "@/data/projects";

export function SelectedWork() {
  return (
    <section id="work" aria-labelledby="selected-work-title" className="shell pt-24 md:pt-36">
      <SectionLabel index="01">SELECTED WORK</SectionLabel>

      <div className="mt-8 grid gap-6 md:grid-cols-12 md:items-end">
        <h2
          id="selected-work-title"
          className="display text-[clamp(2.4rem,6.4vw,5.4rem)] md:col-span-7"
        >
          THE WORK
        </h2>
        <p className="max-w-sm text-sm leading-relaxed text-muted md:col-span-4 md:col-start-9 md:justify-self-end">
          My best photos from events where I captured the moment.
        </p>
      </div>

      <WorkBrowser projects={featuredProjects} />

      <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5 md:mt-24">
        <span className="label">ARCHIVE / 2026</span>
        <Link
          href="/work"
          className="cta-line font-mono text-[10px] tracking-[0.16em] uppercase"
        >
          VIEW FULL ARCHIVE
          <span aria-hidden>→</span>
        </Link>
      </div>
    </section>
  );
}
