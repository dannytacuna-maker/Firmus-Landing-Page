"use client";

import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/components/LanguageProvider";

const WA =
  "https://wa.me/50683379059?text=" +
  encodeURIComponent("Hola Firmus, me interesa contactarlos por WhatsApp.");

const HERO_VIDEO = "/brand/hero-cinematic.mp4";
const HERO_POSTER = "/brand/hero-cinematic-poster.jpg";

/**
 * Circa-style full-bleed muted autoplay loop as the hero background.
 * Sticky stage collapses from the bottom while portfolio sits underneath —
 * reversible on scroll. Reduced-motion: poster still only.
 */
export function Hero() {
  const { t } = useLanguage();
  const trackRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduceMotion(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || reduceMotion) return;
    video.muted = true;
    const play = () => {
      void video.play().catch(() => {});
    };
    play();
    video.addEventListener("loadeddata", play);
    return () => video.removeEventListener("loadeddata", play);
  }, [reduceMotion]);

  useEffect(() => {
    let raf = 0;

    const update = () => {
      const track = trackRef.current;
      const stage = stageRef.current;
      const media = mediaRef.current;
      const content = contentRef.current;
      if (!track || !stage || !media || !content) return;

      const rect = track.getBoundingClientRect();
      const travel = Math.max(1, track.offsetHeight - window.innerHeight);
      const scrolled = Math.min(travel, Math.max(0, -rect.top));
      const p = reduceMotion ? 0 : scrolled / travel;
      const revealing = p > 0.001;

      stage.style.clipPath = `inset(0px 0px ${p * 100}% 0px)`;
      media.style.transform = `scale(${1 + p * 0.08})`;
      content.style.opacity = String(Math.max(0, 1 - p * 1.4));
      content.style.transform = `translate3d(0, ${p * -56}px, 0)`;

      track.style.pointerEvents = "none";
      stage.style.pointerEvents = "none";
      content.style.pointerEvents = revealing ? "none" : "auto";
      track.toggleAttribute("data-revealing", revealing);
    };

    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [reduceMotion]);

  return (
    <div
      ref={trackRef}
      className="pointer-events-none relative z-20 h-[200svh]"
    >
      <section
        id="top"
        ref={stageRef}
        className="pointer-events-none sticky top-0 flex h-[100svh] flex-col justify-end overflow-hidden will-change-[clip-path]"
        style={{ clipPath: "inset(0 0 0 0)" }}
      >
        <div
          ref={mediaRef}
          className="pointer-events-none absolute inset-0 will-change-transform"
        >
          {reduceMotion ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={HERO_POSTER}
              alt={t.hero.imageAlt}
              className="absolute inset-0 h-full w-full object-cover object-center"
              decoding="async"
              fetchPriority="high"
            />
          ) : (
            <video
              ref={videoRef}
              className="absolute inset-0 h-full w-full object-cover object-center"
              src={HERO_VIDEO}
              poster={HERO_POSTER}
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              aria-hidden="true"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-[rgba(20,16,14,0.78)] via-[rgba(20,16,14,0.35)] to-[rgba(20,16,14,0.2)]" />
        </div>

        <div
          ref={contentRef}
          className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-10 will-change-transform md:px-8 md:pb-14"
          style={{
            pointerEvents: "auto",
            paddingTop: "calc(var(--header-h) + 2.5rem)",
          }}
        >
          <div className="animate-rise relative mb-6 h-[135px] w-[min(92vw,472px)] sm:mb-8 sm:h-[158px] sm:w-[540px] md:mb-9 md:h-[189px] md:w-[630px] lg:h-[214px] lg:w-[720px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/brand/logo-firmus-on-dark.png"
              alt={t.hero.logoAlt}
              className="pointer-events-none h-full w-full object-contain object-left drop-shadow-[0_10px_28px_rgba(0,0,0,0.5)]"
            />
          </div>
          <div className="mt-2 max-w-2xl">
            <h1 className="animate-rise-delay-1 font-display text-2xl leading-tight font-semibold tracking-tight text-white sm:text-3xl md:text-4xl">
              {t.hero.title}
            </h1>
            <p className="animate-rise-delay-2 mt-4 max-w-xl text-base leading-relaxed text-white/78 md:text-lg">
              {t.hero.support}
            </p>
            <div className="animate-rise-delay-3 mt-8 flex flex-wrap items-center gap-3">
              <a
                href={WA}
                target="_blank"
                rel="noopener noreferrer"
                className="glow-accent inline-flex items-center rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-white transition-transform hover:scale-[1.02]"
              >
                {t.hero.ctaPrimary}
              </a>
              <a
                href="#servicios"
                className="inline-flex items-center rounded-full border border-white/35 px-6 py-3 text-sm text-white transition-colors hover:border-white hover:bg-white/10"
              >
                {t.hero.ctaSecondary}
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
