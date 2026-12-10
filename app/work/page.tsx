import type { Metadata } from "next";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { WorkBrowser } from "@/components/gallery/WorkBrowser";
import { sortedProjects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Selected photography by JASTRZAB — sport, stage, nature and architecture work from 2023 to 2026.",
  alternates: { canonical: "/work" },
  openGraph: {
    title: "Work — JASTRZAB",
    description:
      "Selected photography by JASTRZAB — sport, stage, nature and architecture work.",
    images: [{ url: "/images/raec-2026/hero.jpg", width: 1248, height: 832 }],
  },
};

export default function WorkPage() {
  return (
    <div className="shell pt-8 md:pt-12">
      <SectionLabel index="02">ARCHIVE / 2023—2026</SectionLabel>

      <div className="mt-8 grid gap-6 md:grid-cols-12 md:items-end">
        <h1 className="display text-[clamp(2.7rem,8.4vw,7.4rem)] md:col-span-8">
          SELECTED WORK<span className="text-accent">.</span>
        </h1>
        <p className="max-w-sm text-sm leading-relaxed text-muted md:col-span-3 md:col-start-10 md:pb-2">
          Open the gallery to see the full sequence, or filter the archive
          by field.
        </p>
      </div>

      <WorkBrowser projects={sortedProjects} />
    </div>
  );
}
