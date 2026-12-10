import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { SelectedWork } from "@/components/home/SelectedWork";
import { Intro } from "@/components/interactions/Intro";

export const metadata: Metadata = {
  title: "JASTRZAB — Independent Photographer",
  description:
    "An independent photographic practice by JASTRZAB. Selected work 2023—2026: people, places, light and the moments in between.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <Intro />
      <Hero />

      <section aria-label="Statement" className="shell pt-20 md:pt-28">
        <div className="grid gap-6 border-t border-line pt-4 md:grid-cols-12">
          <p className="label md:col-span-3">STATEMENT / 2026</p>
          <p className="max-w-[46ch] text-[clamp(1.35rem,2.6vw,2.15rem)] leading-[1.28] tracking-[-0.02em] md:col-span-8 md:col-start-5">
            Photography isn’t just about taking a picture; it’s about
            capturing a moment and the emotions contained within it.
          </p>
        </div>
      </section>

      <SelectedWork />
    </>
  );
}
