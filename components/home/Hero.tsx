"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";

const EASE = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const reducedMotion = useReducedMotion();
  const offset = reducedMotion ? 0 : 0.95;

  const line = (delay: number) => ({
    initial: reducedMotion ? false : { y: "110%" },
    animate: { y: "0%" },
    transition: { duration: 1, ease: EASE, delay: offset + delay },
  });

  const fade = (delay: number) => ({
    initial: reducedMotion ? false : { opacity: 0, y: 12 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, ease: EASE, delay: offset + delay },
  });

  return (
    <section aria-labelledby="hero-title" className="pt-6 md:pt-10">
      <div className="shell">
        <motion.div
          {...fade(0)}
          className="flex items-center justify-between border-b border-line pb-3"
        >
          <p className="label">JASTRZAB / INDEPENDENT PHOTOGRAPHER</p>
          <p className="label hidden sm:block">ARCHIVE — VOL. 01 / 2026</p>
          <p className="label sm:hidden">VOL. 01</p>
        </motion.div>

        <div className="mt-10 grid gap-8 md:mt-16 md:grid-cols-12 md:items-end">
          <h1
            id="hero-title"
            className="display text-[clamp(2.1rem,7.7vw,7.3rem)] md:col-span-9"
          >
            <span className="block overflow-hidden pb-[0.06em]">
              <motion.span className="block" {...line(0.05)}>
                THROUGH MY EYES,
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-[0.06em]">
              <motion.span className="block" {...line(0.15)}>
                THROUGH MY LENS<span className="text-accent">.</span>
              </motion.span>
            </span>
          </h1>

          <motion.div
            {...fade(0.4)}
            className="md:col-span-3 md:pb-3"
          >
            <p className="max-w-[26ch] text-sm leading-relaxed text-muted md:text-[13px]">
              An ongoing exploration of people, places, light and the moments
              in between.
            </p>
            <Link
              href="/work"
              className="cta-line mt-6 font-mono text-[10px] tracking-[0.16em] text-fg uppercase"
            >
              ENTER THE ARCHIVE
              <span aria-hidden>→</span>
            </Link>
          </motion.div>
        </div>
      </div>

      <div className="shell mt-8 md:mt-12">
        <motion.div
          initial={
            reducedMotion ? false : { clipPath: "inset(0 0 100% 0)", opacity: 0.6 }
          }
          animate={{ clipPath: "inset(0 0 0% 0)", opacity: 1 }}
          transition={{ duration: 1.2, ease: EASE, delay: offset + 0.25 }}
          className="photo-frame aspect-[4/5] sm:aspect-[16/9] md:aspect-[16/7]"
        >
          <Image
            src="/images/hero.jpg"
            alt="Featured photograph from the JASTRZAB archive"
            fill
            priority
            sizes="100vw"
            className="photo-img"
          />
        </motion.div>

        <motion.div
          {...fade(0.75)}
          className="mt-5 flex flex-wrap items-start justify-between gap-x-10 gap-y-4 border-t border-line pt-4"
        >
          <div className="grid grid-cols-2 gap-x-10 gap-y-3 sm:grid-cols-4">
            <Meta label="SERIES" value="RAEC 2026" />
            <Meta label="YEAR" value="2026" />
            <Meta label="FIELD" value="PHOTOGRAPHY" />
            <Meta label="FRAME" value="001 / 030" />
          </div>
          <div className="flex items-center gap-3">
            <span className="label">SCROLL</span>
            <span className="relative block h-6 w-px overflow-hidden bg-line">
              <motion.span
                className="absolute inset-x-0 top-0 block h-2 bg-fg"
                animate={
                  reducedMotion ? undefined : { y: ["-100%", "460%"] }
                }
                transition={{
                  repeat: Infinity,
                  duration: 1.8,
                  ease: "easeInOut",
                }}
              />
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Meta({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="label">{label}</p>
      <p className="mono mt-1 text-[10px] text-fg">{value}</p>
    </div>
  );
}
