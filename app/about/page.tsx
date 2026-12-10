import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { TechnicalMetadata } from "@/components/ui/TechnicalMetadata";

export const metadata: Metadata = {
  title: "About",
  description:
    "JASTRZAB is an independent photographer and visual storyteller based in Wrocław, working with sport, stage, nature and architecture.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About — JASTRZAB",
    description:
      "An independent photographic practice based in Wrocław. Sport, stage, nature and architectural work.",
    images: [{ url: "/images/portrait.jpg", width: 1248, height: 832 }],
  },
};

const interests = [
  "Natural light",
  "Ordinary gestures",
  "Provincial architecture",
  "Working cities",
  "The edge of the frame",
];

export default function AboutPage() {
  return (
    <div className="shell pt-8 md:pt-12">
      <SectionLabel index="03">ABOUT / STUDIO</SectionLabel>

      <h1 className="display mt-8 max-w-[16ch] text-[clamp(2.3rem,7vw,6.4rem)]">
        OBSERVING THE WORLD, ONE FRAME AT A TIME.
      </h1>

      <div className="mt-14 grid gap-12 md:mt-20 md:grid-cols-12">
        <figure className="md:col-span-5">
          <div className="photo-frame aspect-[4/5]">
            <Image
              src="/images/portrait.jpg"
              alt="JASTRZAB holding a film camera in a sunlit studio"
              fill
              sizes="(min-width: 768px) 40vw, 100vw"
              className="photo-img"
              priority
            />
          </div>
          <figcaption className="mt-3 flex items-center justify-between border-t border-line pt-3">
            <span className="label">JASTRZAB — SELF PORTRAIT</span>
            <span className="label">WROCŁAW, PL</span>
          </figcaption>
        </figure>

        <div className="md:col-span-6 md:col-start-7">
          <div className="space-y-5 text-[15px] leading-relaxed text-muted">
            <p>
              I am JASTRZAB, a photographer based in Wrocław. I make long-term
              series about people and the spaces they live in: small towns,
              stairwells, waiting rooms, the last light on a kitchen wall.
            </p>
            <p>
              I trained as a graphic designer and came to photography through
              the printed page. That background still shapes how I frame —
              geometry first, then the person who breaks it.
            </p>
            <p>
              I work on film and digital, usually with one lens. I do not direct
              people. I wait, I return, and I keep the frames where something
              ordinary holds still long enough to be seen.
            </p>
          </div>

          <blockquote className="mt-10 border-l border-line pl-5 text-[clamp(1.15rem,2vw,1.6rem)] leading-snug tracking-tight">
            “A good photograph does not explain. It gives you a place to look.”
          </blockquote>
        </div>
      </div>

      <section aria-labelledby="practice-title" className="mt-20 md:mt-32">
        <h2 id="practice-title" className="label border-t border-line pt-3">
          PRACTICE / INTERESTS
        </h2>
        <div className="mt-6 grid gap-10 md:grid-cols-12">
          <ol className="md:col-span-7">
            {interests.map((interest, index) => (
              <li
                key={interest}
                className="flex items-baseline gap-5 border-b border-line py-4"
              >
                <span className="label w-6 shrink-0">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span
                  className="h-[3px] w-[3px] shrink-0 rounded-full bg-fg"
                  aria-hidden
                />
                <span className="text-lg tracking-tight md:text-xl">
                  {interest}
                </span>
              </li>
            ))}
          </ol>

          <div className="md:col-span-4 md:col-start-9">
            <p className="label">PHILOSOPHY</p>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              Photography is a way of paying attention, not a way of proving
              something. I keep the work slow and the process small: one body,
              one camera, many returns.
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="facts-title" className="mt-20 md:mt-32">
        <h2 id="facts-title" className="label border-t border-line pt-3">
          TECHNICAL INFORMATION
        </h2>
        <div className="mt-6 grid gap-10 md:grid-cols-12">
          <div className="md:col-span-7">
            <TechnicalMetadata
              rows={[
                { label: "BASED IN", value: "WROCŁAW, POLAND" },
                { label: "FOCUS", value: "PHOTOGRAPHY / VISUAL STORYTELLING" },
                { label: "AVAILABLE FOR", value: "SELECTED PROJECTS" },
              ]}
            />
          </div>
          <div className="md:col-span-4 md:col-start-9">
            <p className="text-sm leading-relaxed text-muted">
              Open to sport, event and editorial commissions, and long-term
              collaborations. Studio visits by appointment.
            </p>
            <Link
              href="/contact"
              className="cta-line mt-6 font-mono text-[10px] tracking-[0.16em] uppercase"
            >
              START A CONVERSATION
              <span aria-hidden>→</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
