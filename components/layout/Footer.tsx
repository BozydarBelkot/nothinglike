import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { DotMatrix } from "@/components/interactions/DotMatrix";

const navigation = [
  { href: "/work", label: "WORK" },
  { href: "/about", label: "ABOUT" },
  { href: "/contact", label: "CONTACT" },
];

export function Footer() {
  return (
    <footer className="mt-24 border-t border-line md:mt-36">
      <div className="shell py-12 md:py-16">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <DotMatrix
              cols={14}
              rows={4}
              pattern="diagonal"
              animate="scan"
              className="h-7 w-auto text-fg"
              title="JASTRZAB dot pattern"
            />
            <p className="mt-8 max-w-xs text-sm leading-relaxed text-muted">
              An independent photographic practice concerned with people,
              places and the quality of ordinary light.
            </p>
          </div>

          <div className="md:col-span-3 md:col-start-7">
            <p className="label">INDEX</p>
            <ul className="mt-4 space-y-2">
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="link-quiet font-mono text-[11px] tracking-[0.12em] uppercase"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="label">CONTACT</p>
            <ul className="mt-4 space-y-2 font-mono text-[11px] uppercase tracking-[0.12em]">
              <li>
                <a href="mailto:wijastrzab@gmail.com" className="link-quiet">
                  WIJASZTRZAB@GMAIL.COM
                </a>
              </li>
              <li>
                <a
                  href="https://www.instagram.com/jastrzab_foto/"
                  target="_blank"
                  rel="noreferrer"
                  className="link-quiet"
                >
                  INSTAGRAM
                </a>
              </li>
              <li>
                <a
                  href="https://www.facebook.com/jastrzab.foto/"
                  target="_blank"
                  rel="noreferrer"
                  className="link-quiet"
                >
                  FACEBOOK
                </a>
              </li>
              <li className="pt-2 text-muted">WROCŁAW, POLAND</li>
              <li className="text-muted">AVAILABLE ACROSS POLAND</li>
            </ul>
          </div>
        </div>

        <div className="mt-14 border-t border-line pt-6">
          <Logo imageClassName="w-[168px] md:w-[214px]" />
          <div className="mt-6 flex flex-col gap-3 font-mono text-[10px] uppercase tracking-[0.14em] text-muted sm:flex-row sm:items-center sm:justify-between">
            <p>© 2026 JASTRZAB — ALL RIGHTS RESERVED</p>
            <p>INDEPENDENT PHOTOGRAPHY / VISUAL STORYTELLING</p>
            <a href="#top" className="link-quiet text-fg">
              BACK TO TOP ↑
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
