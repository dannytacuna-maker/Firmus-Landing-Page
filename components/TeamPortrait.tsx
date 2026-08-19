"use client";

import Image from "next/image";
import { PhotoPop } from "@/components/PhotoPop";

type TeamPortraitProps = {
  src: string;
  alt: string;
  objectPositionClass: string;
  priority?: boolean;
};

/**
 * Allan & Jackie — Saprissa-style rounded photo pop on scroll.
 */
export function TeamPortrait({
  src,
  alt,
  objectPositionClass,
  priority = false,
}: TeamPortraitProps) {
  return (
    <PhotoPop
      className="mb-8"
      frameClassName="relative aspect-[4/5] overflow-hidden bg-[var(--bg-elevated)]"
    >
      <Image
        src={src}
        alt={alt}
        fill
        className={`object-cover ${objectPositionClass}`}
        sizes="(max-width: 768px) 100vw, 40vw"
        priority={priority}
      />
    </PhotoPop>
  );
}
