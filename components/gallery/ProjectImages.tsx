"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence } from "motion/react";
import type { ProjectImage } from "@/data/projects";
import { Lightbox } from "@/components/gallery/Lightbox";
import { pad } from "@/lib/utils";

interface PhotoProps {
  image: ProjectImage;
  index: number;
  total: number;
  onOpen: (index: number) => void;
}

function Photo({ image, index, total, onOpen }: PhotoProps) {
  return (
    <button
      type="button"
      onClick={() => onOpen(index)}
      data-cursor="view"
      aria-label={`Open image ${index + 1} of ${total}${
        image.caption ? `, ${image.caption}` : ""
      }`}
      className="reveal-color group block w-full text-left"
    >
      <div className="photo-frame aspect-[4/3]">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes="(min-width: 1024px) 31vw, (min-width: 640px) 47vw, 100vw"
          className="photo-img"
        />
        <span className="view-tag">
          <span className="h-[3px] w-[3px] rounded-full bg-fg" aria-hidden />
          VIEW
        </span>
      </div>
      <div className="mt-3 flex items-start justify-between gap-6 border-t border-line pt-2">
        <span className="label max-w-[46ch]">{image.caption ?? image.alt}</span>
        <span className="label shrink-0 text-fg">{pad(index + 1)}</span>
      </div>
    </button>
  );
}

export function ProjectImages({
  images,
  title,
}: {
  images: ProjectImage[];
  title: string;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const total = images.length;

  return (
    <>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:gap-8 lg:grid-cols-3">
        {images.map((image, index) => (
          <Photo
            key={image.src}
            image={image}
            index={index}
            total={total}
            onOpen={setOpenIndex}
          />
        ))}
      </div>

      <AnimatePresence>
        {openIndex !== null && (
          <Lightbox
            images={images}
            index={openIndex}
            title={title}
            onClose={() => setOpenIndex(null)}
            onIndexChange={setOpenIndex}
          />
        )}
      </AnimatePresence>
    </>
  );
}
