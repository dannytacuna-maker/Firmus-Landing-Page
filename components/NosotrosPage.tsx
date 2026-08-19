"use client";

import Link from "next/link";
import { SectionDepth } from "@/components/SectionDepth";
import { TeamPortrait } from "@/components/TeamPortrait";
import { useLanguage } from "@/components/LanguageProvider";

const TEAM_PHOTOS = [
  "/brand/allan-ortega.jpg",
  "/brand/jackie-aguilar.jpg",
] as const;

/** Allan head-forward; Jackie portrait pre-cropped so face sits near center. */
const TEAM_OBJECT_POSITION = [
  "object-[center_20%]",
  "object-[center_22%]",
] as const;

const COMMITMENT_ICONS = [
  (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M20 21a8 8 0 0 0-16 0" />
      <circle cx="12" cy="8" r="4" />
    </svg>
  ),
  (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <rect x="5" y="11" width="14" height="10" rx="2" />
      <path d="M9 11V8a3 3 0 0 1 6 0v3" />
    </svg>
  ),
  (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="3" />
      <path d="M12 2v2" />
      <path d="M22 12h-2" />
    </svg>
  ),
  (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M12 2l8 4v6c0 5-3.5 9.5-8 10-4.5-.5-8-5-8-10V6l8-4z" />
      <path d="M9 12l2 2 4-5" />
    </svg>
  ),
  (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M12 2l1.5 4.5L18 8l-4.5 1.5L12 14l-1.5-4.5L6 8l4.5-1.5L12 2z" />
      <path d="M19 13l.8 2.2L22 16l-2.2.8L19 19l-.8-2.2L16 16l2.2-.8L19 13z" />
    </svg>
  ),
  (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M20 6L9 17l-5-5" />
      <circle cx="12" cy="12" r="10" />
    </svg>
  ),
] as const;

export function NosotrosPage() {
  const { t } = useLanguage();
  const n = t.nosotros;

  return (
    <main className="relative min-h-screen">
      {/* Intro + misión/visión/compromiso — black band */}
      <section
        id="nosotros-dark"
        data-header-theme="dark"
        className="relative bg-[var(--portfolio-ink)] text-white"
      >
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_55%_at_50%_0%,rgba(239,64,35,0.18),transparent_65%)]"
          aria-hidden
        />
        <div className="relative z-10 mx-auto max-w-7xl px-5 pt-[calc(var(--header-h)+1.25rem)] md:px-8 md:pt-[calc(var(--header-h)+2rem)] xl:pt-[calc(var(--header-h)+2.5rem)]">
          <div className="mb-8 flex justify-end md:mb-10">
            <Link
              href="/"
              className="text-sm text-white/65 transition-colors hover:text-white"
            >
              ← {n.back}
            </Link>
          </div>

          <header className="relative max-w-3xl pb-8 md:pb-10">
            <p className="text-xs tracking-[0.22em] text-[var(--accent)] uppercase">
              {n.eyebrow}
            </p>
            <h1 className="font-display mt-3 text-[1.75rem] font-semibold tracking-tight text-white sm:text-3xl md:text-5xl">
              {n.title}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-white/75 md:mt-5 md:text-lg">
              {n.support}
            </p>
          </header>

          <div className="grid gap-3 pb-10 sm:grid-cols-3 sm:gap-5 sm:pb-12">
            {t.authority.proofs.map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-white/12 bg-white/[0.07] px-4 py-5 backdrop-blur-sm sm:px-5 sm:py-6"
              >
                <p className="text-xs tracking-[0.18em] text-white/55 uppercase">
                  {item.label}
                </p>
                <p className="font-display mt-2 text-xl font-semibold text-white sm:mt-3 sm:text-2xl">
                  {item.value}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-white/65">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative mx-auto grid max-w-7xl gap-6 px-5 pb-12 md:grid-cols-2 md:gap-8 md:px-8 md:pb-16">
          <article className="rounded-2xl border border-white/10 bg-white/[0.06] p-7 backdrop-blur-sm md:p-9">
            <p className="text-xs tracking-[0.22em] text-[var(--accent)] uppercase">
              {n.missionLabel}
            </p>
            <h2 className="font-display mt-3 text-2xl font-semibold tracking-tight text-white md:text-3xl">
              {n.missionLabel}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-white/70 md:text-lg">
              {n.mission}
            </p>
          </article>
          <article className="rounded-2xl border border-white/10 bg-white/[0.06] p-7 backdrop-blur-sm md:p-9">
            <p className="text-xs tracking-[0.22em] text-[var(--accent)] uppercase">
              {n.visionLabel}
            </p>
            <h2 className="font-display mt-3 text-2xl font-semibold tracking-tight text-white md:text-3xl">
              {n.visionLabel}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-white/70 md:text-lg">
              {n.vision}
            </p>
          </article>
        </div>

        {n.commitments?.length ? (
          <div className="relative mx-auto max-w-7xl px-5 pb-16 md:px-8 md:pb-24">
            <p className="text-xs tracking-[0.22em] text-[var(--accent)] uppercase">
              {n.commitmentLabel}
            </p>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {n.commitments.map((item, idx) => (
                <li
                  key={item}
                  className="rounded-xl border border-white/10 bg-white/[0.06] px-5 py-5 text-sm leading-relaxed text-white/75 md:text-base"
                >
                  <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl border border-[rgba(239,64,35,0.35)] bg-[rgba(239,64,35,0.15)] text-[var(--accent)]">
                    {COMMITMENT_ICONS[idx] ?? COMMITMENT_ICONS[0]}
                  </span>
                  <span className="block">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </section>

      {/* Equipo portraits — white */}
      <section
        id="equipo"
        className="relative border-t border-[var(--line)] bg-white"
        aria-label={n.teamEyebrow}
      >
        <SectionDepth variant="void" />
        <div className="relative mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24">
          <h2 className="sr-only">{n.teamTitle}</h2>

          <div className="grid gap-16 md:grid-cols-2 md:gap-12 lg:gap-16">
            {n.members.map((member, index) => (
              <article key={member.email} className="group">
                <TeamPortrait
                  src={TEAM_PHOTOS[index] ?? TEAM_PHOTOS[0]}
                  alt={member.name}
                  objectPositionClass={
                    TEAM_OBJECT_POSITION[index] ?? TEAM_OBJECT_POSITION[0]
                  }
                  priority={index === 0}
                />
                <div className="depth-card--soft mt-1 rounded-b-2xl border-t border-[var(--line)] px-5 pt-6 pb-7 md:px-6">
                  <p className="text-xs tracking-[0.18em] text-[var(--accent)] uppercase">
                    {member.role}
                  </p>
                  <h3 className="font-display mt-2 text-2xl font-semibold tracking-tight md:text-3xl">
                    {member.name}
                  </h3>
                  <a
                    href={`mailto:${member.email}`}
                    className="mt-2 inline-block text-sm text-[var(--text-muted)] transition-colors hover:text-[var(--accent)]"
                  >
                    {member.email}
                  </a>
                  <div className="mt-6 space-y-4 text-base leading-relaxed text-[var(--text-muted)]">
                    {member.bio.map((paragraph) => (
                      <p key={paragraph.slice(0, 48)}>{paragraph}</p>
                    ))}
                  </div>
                  {member.quote ? (
                    <p className="font-display mt-6 text-lg text-[var(--text-primary)] italic">
                      “{member.quote}”
                    </p>
                  ) : null}
                </div>
              </article>
            ))}
          </div>

          <div className="mt-16 flex flex-wrap items-center gap-4 border-t border-[var(--line)] pt-10">
            <Link
              href="/#contacto"
              className="glow-accent inline-flex items-center rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-white transition-transform hover:scale-[1.02]"
            >
              {n.cta}
            </Link>
            <Link
              href="/"
              className="text-sm text-[var(--text-muted)] transition-colors hover:text-[var(--text-primary)]"
            >
              {n.back}
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
