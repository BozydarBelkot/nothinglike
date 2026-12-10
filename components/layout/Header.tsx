"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { DotMatrix } from "@/components/interactions/DotMatrix";
import { cn } from "@/lib/utils";

const links = [
  { href: "/work", label: "WORK", index: "02" },
  { href: "/about", label: "ABOUT", index: "03" },
  { href: "/contact", label: "CONTACT", index: "04" },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    document.body.dataset.locked = "true";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.dataset.locked = "false";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-line bg-bg">
        <div className="shell flex h-14 items-center justify-between md:h-16">
          <Link
            href="/"
            aria-label="JASTRZAB — home"
            className="flex items-center gap-3 py-2"
          >
            <Logo
              priority
              imageClassName="w-[88px] sm:w-[100px] md:w-[112px]"
            />
            <span className="label hidden pt-[2px] sm:block">
              STUDIO / 001
            </span>
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive(link.href) ? "page" : undefined}
                className={cn(
                  "group relative px-3 py-2 font-mono text-[10px] tracking-[0.16em] transition-colors",
                  isActive(link.href) ? "text-fg" : "text-muted hover:text-fg",
                )}
              >
                <span
                  className={cn(
                    "absolute left-0 top-1/2 h-[3px] w-[3px] -translate-y-1/2 rounded-full bg-fg transition-opacity",
                    isActive(link.href) ? "opacity-100" : "opacity-0",
                  )}
                  aria-hidden
                />
                {link.label}
              </Link>
            ))}
            <span className="mx-2 h-4 w-px bg-line" aria-hidden />
            <ThemeToggle />
          </nav>

          <div className="flex items-center gap-1 md:hidden">
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              aria-expanded={open}
              className="grid h-9 w-9 place-items-center text-fg"
            >
              <Menu className="h-4 w-4" strokeWidth={1.4} aria-hidden />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[70] flex flex-col bg-bg md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
          >
            <div className="shell flex h-14 items-center justify-between border-b border-line">
              <span className="label">INDEX / NAVIGATION</span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="grid h-9 w-9 place-items-center text-fg"
              >
                <X className="h-4 w-4" strokeWidth={1.4} aria-hidden />
              </button>
            </div>

            <nav aria-label="Mobile" className="shell flex flex-1 flex-col justify-center">
              {links.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 + i * 0.05, duration: 0.4 }}
                >
                  <Link
                    href={link.href}
                    className="flex items-baseline justify-between border-b border-line py-5"
                  >
                    <span className="display text-[13vw] leading-none">
                      {link.label}
                    </span>
                    <span className="label">{link.index}</span>
                  </Link>
                </motion.div>
              ))}
            </nav>

            <div className="shell flex items-end justify-between gap-6 pb-8">
              <div>
                <p className="label">INDEPENDENT PHOTOGRAPHER</p>
                <p className="mono mt-2 text-fg">WROCŁAW / PL</p>
              </div>
              <DotMatrix
                cols={7}
                rows={5}
                pattern="diagonal"
                animate="breathe"
                className="h-10 w-auto text-fg"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
