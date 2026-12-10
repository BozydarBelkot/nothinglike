import type { Metadata } from "next";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { DotMatrix } from "@/components/interactions/DotMatrix";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact JASTRZAB for sports, event and editorial commissions, collaborations and print enquiries. Based in Wrocław, available across Poland.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact — JASTRZAB",
    description:
      "Sports, event and editorial commissions, and long-term collaborations. Based in Wrocław, available across Poland.",
    images: [{ url: "/images/raec-2026/hero.jpg", width: 1248, height: 832 }],
  },
};

const details = [
  {
    label: "INSTAGRAM",
    value: "@JASTRZAB_FOTO",
    href: "https://www.instagram.com/jastrzab_foto/",
    external: true,
  },
  {
    label: "FACEBOOK",
    value: "JASTRZAB.FOTO",
    href: "https://www.facebook.com/jastrzab.foto/",
    external: true,
  },
  {
    label: "LOCATION",
    value: "WROCŁAW, POLAND / CET",
  },
  {
    label: "AVAILABILITY",
    value: "SELECTED PROJECTS — 2026",
  },
];

export default function ContactPage() {
  return (
    <div className="shell pt-8 md:pt-12">
      <SectionLabel index="04">CONTACT / STUDIO</SectionLabel>

      <h1 className="display mt-8 text-[clamp(2.8rem,9vw,8.6rem)]">
        LET&apos;S CREATE
        <br />
        SOMETHING<span className="text-accent">.</span>
      </h1>

      <div className="mt-12 grid gap-12 border-t border-line pt-8 md:mt-20 md:grid-cols-12">
        <div className="md:col-span-7">
          <p className="max-w-sm text-sm leading-relaxed text-muted">
            Sports, event and editorial commissions, long-term collaborations
            and prints. I answer every serious note within two working days.
          </p>

          <a
            href="mailto:wijastrzab@gmail.com"
            className="group mt-12 inline-block md:mt-16"
          >
            <span className="label block">EMAIL</span>
            <span className="mt-3 flex items-baseline gap-3 text-[clamp(1.35rem,3.4vw,2.9rem)] tracking-[-0.03em]">
              <span className="border-b border-transparent pb-1 transition-colors group-hover:border-fg">
                wijastrzab@gmail.com
              </span>
              <span
                aria-hidden
                className="font-mono text-base text-muted transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1"
              >
                ↗
              </span>
            </span>
          </a>
        </div>

        <div className="md:col-span-4 md:col-start-9">
          <dl className="divide-y divide-line border-y border-line">
            {details.map((detail) => (
              <div
                key={detail.label}
                className="flex items-baseline justify-between gap-6 py-4"
              >
                <dt className="label">{detail.label}</dt>
                <dd className="text-right font-mono text-[10px] tracking-[0.1em] uppercase">
                  {detail.href ? (
                    <a
                      href={detail.href}
                      target={detail.external ? "_blank" : undefined}
                      rel={detail.external ? "noreferrer" : undefined}
                      className="link-quiet"
                    >
                      {detail.value}
                    </a>
                  ) : (
                    detail.value
                  )}
                </dd>
              </div>
            ))}
          </dl>
          <DotMatrix
            cols={8}
            rows={4}
            pattern="diagonal"
            animate="breathe"
            className="mt-10 h-8 w-auto text-fg"
            title="JASTRZAB dot pattern"
          />
        </div>
      </div>

      <div className="mt-20 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-4 md:mt-32">
        <p className="label">STUDIO / WROCŁAW — AVAILABLE ACROSS POLAND</p>
        <p className="label">RESPONSE WITHIN 48H</p>
      </div>
    </div>
  );
}
