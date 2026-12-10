"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Logo } from "@/components/brand/Logo";
import { DotMatrix } from "@/components/interactions/DotMatrix";

export function Intro() {
  const reducedMotion = useReducedMotion();
  const [active, setActive] = useState(true);

  useEffect(() => {
    if (reducedMotion) {
      setActive(false);
      return;
    }
    const timer = window.setTimeout(() => setActive(false), 950);
    return () => window.clearTimeout(timer);
  }, [reducedMotion]);

  useEffect(() => {
    if (!active) return;
    const previous = document.body.dataset.locked;
    document.body.dataset.locked = "true";
    return () => {
      document.body.dataset.locked = previous ?? "false";
    };
  }, [active]);

  return (
    <AnimatePresence>
      {active && (
        <motion.div
          className="intro-overlay"
          initial={{ y: 0 }}
          exit={reducedMotion ? { opacity: 0 } : { y: "-100%" }}
          transition={{
            duration: reducedMotion ? 0.01 : 0.55,
            ease: [0.22, 1, 0.36, 1],
          }}
          aria-hidden
        >
          <div className="flex flex-col items-center gap-8 px-6">
            <Logo priority imageClassName="w-[144px]" />
            <DotMatrix
              cols={18}
              rows={5}
              pattern="random"
              animate="in"
              className="h-8 w-auto text-fg"
              seed={3}
            />
            <div className="flex w-[180px] flex-col gap-3">
              <div className="intro-progress">
                <span />
              </div>
              <div className="flex items-center justify-between">
                <span className="label">LOADING ARCHIVE</span>
                <span className="label">001 / 006</span>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
