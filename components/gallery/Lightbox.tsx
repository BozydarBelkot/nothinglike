"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import type { ProjectImage } from "@/data/projects";
import { DotMatrix } from "@/components/interactions/DotMatrix";
import { pad } from "@/lib/utils";

interface LightboxProps {
  images: ProjectImage[];
  index: number;
  title: string;
  onClose: () => void;
  onIndexChange: (index: number) => void;
}

export function Lightbox({
  images,
  index,
  title,
  onClose,
  onIndexChange,
}: LightboxProps) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const swipeStart = useRef<number | null>(null);
  const reducedMotion = useReducedMotion();
  const total = images.length;
  const image = images[index];

  const next = useCallback(() => {
    onIndexChange((index + 1) % total);
  }, [index, onIndexChange, total]);

  const previous = useCallback(() => {
    onIndexChange((index - 1 + total) % total);
  }, [index, onIndexChange, total]);

  const restoreFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const previousLock = document.body.dataset.locked;
    restoreFocusRef.current = document.activeElement as HTMLElement | null;
    document.body.dataset.locked = "true";
    closeRef.current?.focus();

    return () => {
      document.body.dataset.locked = previousLock ?? "false";
      restoreFocusRef.current?.focus?.();
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        next();
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        previous();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [next, onClose, previous]);

  if (!image) return null;

  return (
    <motion.div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={`${title} — fullscreen image viewer`}
      initial={reducedMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="flex items-center justify-between gap-4 border-b border-line px-4 py-3 md:px-6">
        <div className="flex min-w-0 items-center gap-4">
          <span className="mono shrink-0 text-[10px] text-fg">
            {pad(index + 1)} / {pad(total)}
          </span>
          <span className="label hidden truncate sm:block">{title}</span>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={previous}
            className="lb-button"
            aria-label="Previous image"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={1.4} aria-hidden />
          </button>
          <button
            type="button"
            onClick={next}
            className="lb-button"
            aria-label="Next image"
          >
            <ArrowRight className="h-4 w-4" strokeWidth={1.4} aria-hidden />
          </button>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="lb-button"
            aria-label="Close viewer"
          >
            <X className="h-4 w-4" strokeWidth={1.4} aria-hidden />
          </button>
        </div>
      </div>

      <div
        className="relative flex-1 touch-pan-y select-none"
        onPointerDown={(event) => {
          swipeStart.current = event.clientX;
        }}
        onPointerUp={(event) => {
          if (swipeStart.current === null) return;
          const delta = event.clientX - swipeStart.current;
          swipeStart.current = null;
          if (Math.abs(delta) > 50) {
            if (delta < 0) next();
            else previous();
          }
        }}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={`${image.src}-${index}`}
            className="absolute inset-0"
            initial={reducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              priority
              sizes="100vw"
              className="object-contain p-4 md:p-10"
            />
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="flex items-center justify-between gap-6 border-t border-line px-4 py-3 md:px-6">
        <p className="label max-w-[70%] truncate text-fg">
          {image.caption ?? image.alt}
        </p>
        <DotMatrix
          cols={9}
          rows={2}
          pattern="diagonal"
          animate="scan"
          className="h-3 w-auto shrink-0 text-fg"
        />
      </div>
    </motion.div>
  );
}
