"use client";

import Link from "next/link";
import { SectionDepth } from "@/components/SectionDepth";
import { useLanguage } from "@/components/LanguageProvider";

export function Authority() {
  const { t } = useLanguage();

  return (
    <section className="relative border-t border-[var(--line)]">
      <SectionDepth variant="elevated" />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_80%_20%,rgba(239,64,35,0.07),transparent_55%)]"
        aria-hidden
      />
      <div className="relative mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Large EQUIPO header fills left column (green area in feedback) */}
          <div className="flex min-h-[220px] flex-col justify-center lg:col-span-5 lg:min-h-[340px]">
            <p className="text-xs tracking-[0.28em] text-[var(--accent)] uppercase">
              {t.authority.eyebrow}
            </p>
            <h2 className="font-display mt-4 text-5xl font-semibold tracking-tight leading-[0.95] text-[var(--text-primary)] sm:text-6xl md:text-7xl lg:text-[5.5rem]">
              {t.authority.eyebrow}
            </h2>
          </div>
          <div className="lg:col-span-7">
            <p className="text-lg leading-relaxed text-[var(--text-muted)] md:text-xl">
              {t.authority.body}
            </p>
            <div className="mt-10 grid gap-4 sm:grid-cols-3 sm:gap-5">
              {t.authority.proofs.map((item) => (
                <div
                  key={item.label}
                  className="stat-panel rounded-2xl px-5 py-6"
                >
                  <p className="text-xs tracking-[0.18em] text-[var(--text-muted)] uppercase">
                    {item.label}
                  </p>
                  <p className="font-display mt-3 text-2xl font-semibold text-[var(--text-primary)]">
                    {item.value}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
            <div className="depth-card--soft mt-10 rounded-2xl px-6 py-7">
              <p className="text-sm text-[var(--text-muted)]">
                {t.authority.leadership}
              </p>
              <Link
                href="/nosotros#equipo"
                className="mt-3 inline-flex items-center gap-1 text-base font-medium text-[var(--accent)] transition-colors hover:text-[var(--text-primary)]"
              >
                {t.authority.teamCta} →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
