"use client";

import { CostaRicaMap } from "@/components/CostaRicaMap";
import { PhotoPop } from "@/components/PhotoPop";
import { useLanguage } from "@/components/LanguageProvider";

/** Flag file under /brand/flags/{iso}.svg keyed by localized market name */
const MARKET_FLAG_SRC: Record<string, string> = {
  "Estados Unidos": "/brand/flags/us.svg",
  "United States": "/brand/flags/us.svg",
  "United Kingdom": "/brand/flags/gb.svg",
  "Reino Unido": "/brand/flags/gb.svg",
  Spain: "/brand/flags/es.svg",
  España: "/brand/flags/es.svg",
  Germany: "/brand/flags/de.svg",
  Alemania: "/brand/flags/de.svg",
  Switzerland: "/brand/flags/ch.svg",
  Suiza: "/brand/flags/ch.svg",
  Belgium: "/brand/flags/be.svg",
  Bélgica: "/brand/flags/be.svg",
};

const DIAGRAM_FLAG_BY_INDEX = [
  "/brand/flags/us.svg",
  "/brand/flags/gb.svg",
  "/brand/flags/es.svg",
  "/brand/flags/de.svg",
  "/brand/flags/ch.svg",
  "/brand/flags/be.svg",
] as const;

function FlagImg({
  src,
  alt,
  className = "",
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      className={`h-4 w-6 shrink-0 rounded-[2px] object-cover shadow-sm ring-1 ring-black/10 ${className}`}
      loading="lazy"
      decoding="async"
    />
  );
}

export function Corridor() {
  const { t } = useLanguage();

  return (
    <section id="corredor" className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_85%_20%,rgba(255,255,255,0.14),transparent_55%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_55%_45%_at_10%_80%,rgba(0,0,0,0.08),transparent_55%)]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
          <div>
            <p className="text-xs tracking-[0.22em] text-white/85 uppercase">
              {t.corridor.eyebrow}
            </p>
            <h2 className="font-display mt-3 text-3xl font-semibold tracking-tight text-white md:text-5xl">
              {t.corridor.title}
            </h2>
            <p className="mt-4 text-white/90 md:text-lg">
              {t.corridor.body}
            </p>
            <ul className="mt-8 flex flex-wrap gap-2">
              {t.corridor.markets.map((market) => {
                const flag = MARKET_FLAG_SRC[market];
                return (
                  <li
                    key={market}
                    className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-sm text-[var(--text-primary)] shadow-sm"
                  >
                    {flag ? (
                      <FlagImg src={flag} alt="" />
                    ) : null}
                    {market}
                  </li>
                );
              })}
            </ul>
            <p className="mt-8 text-sm text-white/65">
              {t.corridor.footnote}
            </p>
          </div>

          <PhotoPop frameClassName="surface-panel relative overflow-hidden rounded-[1.75rem] bg-white p-6 md:rounded-[2rem] md:p-8">
            <p className="text-center text-xs tracking-[0.2em] text-[var(--text-muted)] uppercase">
              {t.corridor.diagramLabel}
            </p>
            <svg
              viewBox="0 0 480 260"
              className="mt-6 h-auto w-full"
              role="img"
              aria-label={t.corridor.diagramAria}
            >
              <defs>
                <linearGradient id="lineGlow" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#ef4023" stopOpacity="0.15" />
                  <stop offset="50%" stopColor="#ef4023" stopOpacity="0.9" />
                  <stop offset="100%" stopColor="#ef4023" stopOpacity="0.15" />
                </linearGradient>
              </defs>
              {t.corridor.markets.map((market, i) => {
                const y = 28 + i * 36;
                const flag = DIAGRAM_FLAG_BY_INDEX[i];
                return (
                  <g key={market}>
                    <path
                      className="corridor-path"
                      d={`M 168 ${y} C 230 ${y}, 260 130, 330 130`}
                      fill="none"
                      stroke="url(#lineGlow)"
                      strokeWidth="1.5"
                      style={{ animationDelay: `${0.35 + i * 0.08}s` }}
                    />
                    <circle cx="152" cy={y} r="5" fill="#ef4023" fillOpacity="0.85" />
                    {flag ? (
                      <>
                        <image
                          href={flag}
                          x="8"
                          y={y - 8}
                          width="22"
                          height="16"
                          preserveAspectRatio="xMidYMid slice"
                        />
                        <rect
                          x="8"
                          y={y - 8}
                          width="22"
                          height="16"
                          rx="2"
                          fill="none"
                          stroke="rgba(26,23,20,0.12)"
                          strokeWidth="0.75"
                        />
                      </>
                    ) : null}
                    <text
                      x="36"
                      y={y + 4}
                      fill="#5c564e"
                      fontSize="11"
                      fontFamily="var(--font-body), sans-serif"
                    >
                      {market}
                    </text>
                  </g>
                );
              })}
              <circle cx="330" cy="130" r="10" fill="#ef4023" />
              <circle cx="330" cy="130" r="22" fill="none" stroke="#ef4023" strokeOpacity="0.35" />
              <text
                x="358"
                y="126"
                fill="#1a1714"
                fontSize="13"
                fontFamily="var(--font-display), sans-serif"
              >
                {t.corridor.yourHotel}
              </text>
              <text
                x="358"
                y="144"
                fill="#5c564e"
                fontSize="11"
                fontFamily="var(--font-body), sans-serif"
              >
                Costa Rica
              </text>
              <text
                x="240"
                y="210"
                fill="#ef4023"
                fontSize="12"
                fontFamily="var(--font-display), sans-serif"
                textAnchor="middle"
              >
                FIRMUS
              </text>
            </svg>
          </PhotoPop>
        </div>

        <PhotoPop
          className="mt-10"
          frameClassName="rounded-[1.75rem] bg-white p-6 shadow-[0_20px_50px_rgba(0,0,0,0.18)] md:rounded-[2rem] md:p-8"
        >
          <CostaRicaMap
            label={t.corridor.mapLabel}
            ariaLabel={t.corridor.mapAria}
          />
        </PhotoPop>
      </div>
    </section>
  );
}
