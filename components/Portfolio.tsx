"use client";

import Image from "next/image";
import { useLayoutEffect, useRef, useState } from "react";
import { HotelGallery } from "@/components/HotelGallery";
import { useLanguage } from "@/components/LanguageProvider";

const VISIBLE_COUNT = 3;

export function Portfolio() {
  const { t } = useLanguage();
  const [expanded, setExpanded] = useState(false);
  const hotels = t.portfolio.hotels;
  const hasMore = hotels.length > VISIBLE_COUNT;
  const visibleHotels = expanded ? hotels : hotels.slice(0, VISIBLE_COUNT);

  const toggleRef = useRef<HTMLButtonElement>(null);
  const collapseAnchorRef = useRef<number | null>(null);

  useLayoutEffect(() => {
    if (collapseAnchorRef.current == null || !toggleRef.current) return;
    const topBefore = collapseAnchorRef.current;
    collapseAnchorRef.current = null;
    const topAfter = toggleRef.current.getBoundingClientRect().top;
    const delta = topAfter - topBefore;
    if (Math.abs(delta) > 1) {
      window.scrollBy({ top: delta, left: 0, behavior: "auto" });
    }
  }, [expanded]);

  function handleToggle() {
    if (expanded && toggleRef.current) {
      collapseAnchorRef.current = toggleRef.current.getBoundingClientRect().top;
      setExpanded(false);
      return;
    }
    setExpanded(true);
  }

  return (
    <section
      id="portfolio"
      className="relative z-10 -mt-[100svh] bg-white"
    >
      {/* Soft white depth — no pink wash */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
        <div className="absolute inset-0 bg-white" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_90%_50%_at_50%_-8%,rgba(26,23,20,0.045),transparent_58%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_55%_40%_at_100%_30%,rgba(26,23,20,0.03),transparent_55%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_45%_35%_at_0%_70%,rgba(26,23,20,0.025),transparent_50%)]" />
        <div
          className="absolute inset-0 opacity-[0.35]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(26,23,20,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(26,23,20,0.03) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
            maskImage:
              "radial-gradient(ellipse 70% 60% at 50% 35%, black 15%, transparent 75%)",
          }}
        />
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black/[0.04] to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[rgba(250,250,249,0.9)] to-transparent" />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 pb-16 pt-16 md:px-8 md:pb-28 md:pt-24">
        <header className="relative grid gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)] md:items-end md:gap-12">
          <div>
            <p className="font-display text-[0.7rem] font-semibold tracking-[0.32em] text-[var(--accent)] uppercase">
              {t.portfolio.eyebrow}
            </p>
            <h2 className="font-display mt-4 max-w-xl text-[1.85rem] leading-[1.05] font-semibold tracking-tight text-[var(--text-primary)] sm:text-4xl md:text-5xl lg:text-[3.25rem]">
              {t.portfolio.title}
            </h2>
          </div>
          <p className="max-w-md border-l border-[var(--line)] pl-5 text-base leading-relaxed text-[var(--text-muted)] md:pl-6 md:text-lg">
            {t.portfolio.support}
          </p>
        </header>

        <ul className="mt-14 space-y-0 md:mt-20">
          {visibleHotels.map((hotel, index) => (
            <li
              key={hotel.name}
              className="group/row grid gap-6 border-t border-[var(--line)] py-10 first:border-t-0 first:pt-0 sm:gap-8 md:grid-cols-12 md:items-center md:gap-12 md:py-14"
            >
              <div className="relative z-10 overflow-hidden rounded-2xl md:col-span-5">
                <HotelGallery
                  name={hotel.name}
                  images={hotel.images}
                  dragHint={t.portfolio.dragHint}
                />
              </div>
              <div className="relative z-10 md:col-span-7">
                <a
                  href={hotel.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/card relative block no-underline outline-none"
                >
                  <div className="mb-5 flex h-12 items-center">
                    <span
                      className={`inline-flex h-11 items-center rounded-md px-2.5 py-1 ${
                        hotel.logo.includes("cativo")
                          ? "bg-[rgba(22,36,30,0.96)]"
                          : "bg-[rgba(245,245,244,0.95)]"
                      }`}
                    >
                      <Image
                        src={hotel.logo}
                        alt={`${hotel.name} logo`}
                        width={220}
                        height={56}
                        unoptimized={hotel.logo.endsWith(".svg")}
                        className="h-8 w-auto max-w-[180px] object-contain object-left transition-transform duration-300 group-hover/card:scale-[1.03]"
                      />
                    </span>
                  </div>
                  <p className="text-[0.7rem] tracking-[0.22em] text-[var(--text-muted)] uppercase">
                    <span className="text-[var(--accent)]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="mx-2 text-[var(--line)]">/</span>
                    {hotel.place}
                  </p>
                  <h3 className="font-display mt-2 text-2xl font-semibold tracking-tight text-[var(--text-primary)] transition-colors duration-300 md:text-[2rem] group-hover/card:text-[var(--accent)]">
                    {hotel.name}
                  </h3>
                  <p className="mt-3 max-w-lg text-[var(--text-muted)] transition-colors duration-300 group-hover/card:text-[var(--text-primary)]">
                    {hotel.blurb}
                  </p>
                  <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-[var(--accent)]">
                    {t.portfolio.visitSite}
                    <span
                      className="transition-transform duration-300 group-hover/card:translate-x-1"
                      aria-hidden
                    >
                      →
                    </span>
                  </span>
                </a>
              </div>
            </li>
          ))}
        </ul>

        {hasMore ? (
          <div className="relative mt-2 flex flex-col items-center border-t border-[var(--line)] pt-10 md:pt-12">
            {!expanded ? (
              <div
                className="pointer-events-none absolute inset-x-0 -top-28 h-28 bg-gradient-to-t from-white via-white/80 to-transparent"
                aria-hidden
              />
            ) : null}
            <button
              ref={toggleRef}
              type="button"
              aria-expanded={expanded}
              onClick={handleToggle}
              className="group inline-flex items-center gap-3 text-sm font-semibold tracking-wide text-[var(--text-primary)] transition-colors hover:text-[var(--accent)]"
            >
              <span className="h-px w-8 bg-[var(--line)] transition-colors group-hover:bg-[var(--accent)]" />
              <span>{expanded ? t.portfolio.showLess : t.portfolio.showMore}</span>
              <span
                className={`text-[var(--accent)] transition-transform duration-300 ${
                  expanded ? "rotate-180" : ""
                }`}
                aria-hidden
              >
                ↓
              </span>
              <span className="h-px w-8 bg-[var(--line)] transition-colors group-hover:bg-[var(--accent)]" />
            </button>
          </div>
        ) : null}
      </div>
    </section>
  );
}
