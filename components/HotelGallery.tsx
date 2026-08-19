"use client";

import Image from "next/image";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";

type HotelGalleryProps = {
  name: string;
  images: string[];
  dragHint: string;
};

export function HotelGallery({ name, images, dragHint }: HotelGalleryProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [dragX, setDragX] = useState(0);
  const [dragging, setDragging] = useState(false);
  const startX = useRef(0);
  const width = useRef(1);

  const clampIndex = useCallback(
    (value: number) => Math.max(0, Math.min(images.length - 1, value)),
    [images.length],
  );

  const go = useCallback(
    (next: number) => {
      setIndex(clampIndex(next));
      setDragX(0);
      setDragging(false);
    },
    [clampIndex],
  );

  useEffect(() => {
    setIndex(0);
    setDragX(0);
  }, [images]);

  function onPointerDown(event: ReactPointerEvent<HTMLDivElement>) {
    if (images.length < 2) return;
    // Ignore UI chrome (arrows / dots)
    if ((event.target as HTMLElement).closest("[data-gallery-chrome]")) return;
    const el = trackRef.current;
    if (!el) return;
    width.current = el.clientWidth || 1;
    startX.current = event.clientX;
    setDragging(true);
    el.setPointerCapture(event.pointerId);
  }

  function onPointerMove(event: ReactPointerEvent<HTMLDivElement>) {
    if (!dragging) return;
    setDragX(event.clientX - startX.current);
  }

  function endDrag(event: ReactPointerEvent<HTMLDivElement>) {
    if (!dragging) return;
    const delta = event.clientX - startX.current;
    const threshold = width.current * 0.15;
    setDragging(false);
    setDragX(0);
    if (delta <= -threshold) go(index + 1);
    else if (delta >= threshold) go(index - 1);
  }

  const offsetPercent =
    -index * 100 + (dragging ? (dragX / width.current) * 100 : 0);

  const chromeBtn =
    "absolute top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-[rgba(26,23,20,0.12)] bg-[rgba(255,255,255,0.88)] text-[var(--text-primary)] backdrop-blur-sm transition-colors hover:border-[var(--accent)] hover:bg-white";

  if (!images.length) {
    return (
      <div className="relative aspect-[16/10] bg-[var(--bg-elevated)] md:aspect-[4/3]" />
    );
  }

  return (
    <div className="relative z-10">
      <div
        ref={trackRef}
        className="relative aspect-[16/10] touch-pan-y overflow-hidden select-none md:aspect-[4/3]"
        style={{
          cursor: images.length > 1 ? (dragging ? "grabbing" : "grab") : "default",
          touchAction: "pan-y",
        }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        role="region"
        aria-roledescription="carousel"
        aria-label={name}
      >
        <div
          className="absolute inset-0 flex h-full w-full"
          style={{
            transform: `translate3d(${offsetPercent}%, 0, 0)`,
            transition: dragging
              ? "none"
              : "transform 420ms cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        >
          {images.map((src, i) => (
            <div
              key={`${src}-${i}`}
              className="relative h-full w-full shrink-0 grow-0 basis-full"
            >
              <Image
                src={src}
                alt={`${name} — ${i + 1}`}
                fill
                draggable={false}
                className="pointer-events-none object-cover"
                sizes="(max-width: 768px) 100vw, 40vw"
                quality={90}
                priority={i === 0}
              />
            </div>
          ))}
        </div>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[rgba(26,23,20,0.35)] via-transparent to-transparent" />

        {images.length > 1 ? (
          <>
            {index > 0 ? (
              <button
                type="button"
                data-gallery-chrome
                aria-label="Previous photo"
                className={`${chromeBtn} left-2`}
                onClick={(e) => {
                  e.stopPropagation();
                  go(index - 1);
                }}
              >
                ‹
              </button>
            ) : null}
            {index < images.length - 1 ? (
              <button
                type="button"
                data-gallery-chrome
                aria-label="Next photo"
                className={`${chromeBtn} right-2`}
                onClick={(e) => {
                  e.stopPropagation();
                  go(index + 1);
                }}
              >
                ›
              </button>
            ) : null}
            <div
              data-gallery-chrome
              className="absolute inset-x-0 bottom-3 z-20 flex items-center justify-center gap-1.5"
            >
              {images.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  aria-label={`Photo ${i + 1}`}
                  aria-current={i === index}
                  className={
                    i === index
                      ? "h-1.5 w-5 rounded-full bg-[var(--accent)] transition-all"
                      : "h-1.5 w-1.5 rounded-full bg-[rgba(255,255,255,0.55)] transition-all hover:bg-white"
                  }
                  onClick={(e) => {
                    e.stopPropagation();
                    go(i);
                  }}
                />
              ))}
            </div>
            <p className="pointer-events-none absolute top-3 left-3 rounded-full border border-[rgba(255,255,255,0.35)] bg-[rgba(26,23,20,0.45)] px-2.5 py-1 text-[10px] tracking-[0.14em] text-[rgba(247,243,238,0.9)] uppercase backdrop-blur-sm">
              {dragHint}
            </p>
          </>
        ) : null}
      </div>
    </div>
  );
}
