"use client";

import Image from "next/image";
import { PhotoPop } from "@/components/PhotoPop";
import { useLanguage } from "@/components/LanguageProvider";

const PILLAR_VISUALS = [
  {
    image: "/brand/galleries/lagarta/02.jpg",
    objectPosition: "object-[center_40%]",
    Icon: RepresentationIcon,
  },
  {
    image: "/brand/galleries/parador/03.jpg",
    objectPosition: "object-[center_35%]",
    Icon: ImageIcon,
  },
  {
    image: "/brand/galleries/arenal/01.jpg",
    objectPosition: "object-[center_45%]",
    Icon: PromotionIcon,
  },
] as const;

function RepresentationIcon({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 40 40" fill="none" aria-hidden>
      <circle cx="14" cy="15" r="5" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="26" cy="15" r="5" stroke="currentColor" strokeWidth="1.6" />
      <path
        d="M6 30c1.5-5 5-7.5 8-7.5s6.5 2.5 8 7.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M18 30c1.5-5 5-7.5 8-7.5s6.5 2.5 8 7.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

function ImageIcon({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 40 40" fill="none" aria-hidden>
      <rect
        x="6"
        y="9"
        width="28"
        height="22"
        rx="2.5"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <circle cx="14.5" cy="16.5" r="2.5" stroke="currentColor" strokeWidth="1.6" />
      <path
        d="M7.5 28.5 16 21l6 5 4.5-4 6 6.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PromotionIcon({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 40 40" fill="none" aria-hidden>
      <path
        d="M8 27V13l18-5v24L8 27Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M26 15.5c3.2.8 5.5 2.8 5.5 5.2S29.2 25.1 26 26"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M12 31h10"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Capabilities() {
  const { t } = useLanguage();

  return (
    <section id="servicios" className="relative">
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_45%_at_20%_10%,rgba(255,255,255,0.1),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_40%_at_90%_90%,rgba(0,0,0,0.06),transparent_50%)]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
        <div className="max-w-2xl">
          <p className="text-xs tracking-[0.22em] text-white/85 uppercase">
            {t.capabilities.eyebrow}
          </p>
          <h2 className="font-display mt-3 text-3xl font-semibold tracking-tight text-white md:text-5xl">
            {t.capabilities.title}
          </h2>
          <p className="mt-4 text-white/90 md:text-lg">
            {t.capabilities.support}
          </p>
        </div>

        <ol className="mt-14 grid gap-8 md:grid-cols-3 md:gap-6 lg:gap-8">
          {t.capabilities.pillars.map((pillar, index) => {
            const visual = PILLAR_VISUALS[index] ?? PILLAR_VISUALS[0];
            const Icon = visual.Icon;
            return (
              <li key={pillar.title}>
                <PhotoPop
                  className="h-full"
                  frameClassName="relative flex h-full flex-col overflow-hidden bg-white"
                  delayMs={index * 90}
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={visual.image}
                      alt=""
                      fill
                      className={`object-cover ${visual.objectPosition}`}
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-black/15" />
                    <span className="absolute top-4 left-4 font-display text-sm font-semibold tracking-wide text-white drop-shadow">
                      0{index + 1}
                    </span>
                    <span className="absolute right-4 bottom-4 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/92 text-[var(--accent)] shadow-sm backdrop-blur-sm">
                      <Icon className="h-6 w-6" />
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col px-5 pt-5 pb-6 md:px-6 md:pb-7">
                    <h3 className="font-display text-2xl font-semibold tracking-tight text-[var(--text-primary)]">
                      {pillar.title}
                    </h3>
                    <p className="mt-3 text-[var(--text-muted)] leading-relaxed">
                      {pillar.body}
                    </p>
                  </div>
                </PhotoPop>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
