"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useState, type MouseEvent } from "react";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { useLanguage } from "@/components/LanguageProvider";

const SECTION_LINKS = [
  { href: "/#portfolio", id: "portfolio" },
  { href: "/#servicios", id: "servicios" },
  { href: "/#contacto", id: "contacto" },
] as const;

function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (!el) return false;
  el.scrollIntoView({ behavior: "smooth", block: "start" });
  window.history.pushState(null, "", `/#${id}`);
  return true;
}

function headerHeightPx() {
  const raw = getComputedStyle(document.documentElement)
    .getPropertyValue("--header-h")
    .trim();
  const n = parseFloat(raw);
  return Number.isFinite(n) ? n : 65;
}

/** True when the sticky header bar intersects a themed band. */
function bandOverlapsHeader(band: Element) {
  const headerH = headerHeightPx();
  const rect = band.getBoundingClientRect();
  return rect.top < headerH && rect.bottom > 0;
}

export function SiteHeader() {
  const { t } = useLanguage();
  const pathname = usePathname();
  const menuId = useId();
  const [solid, setSolid] = useState(false);
  const [onDarkBand, setOnDarkBand] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  useEffect(() => {
    let raf = 0;

    const measure = () => {
      raf = 0;
      setSolid(window.scrollY > 28);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? window.scrollY / max : 0;
      setScrollProgress(Math.max(0, Math.min(1, p)));

      let dark = false;
      if (pathname === "/") {
        const band = document.getElementById("firmus-accent-band");
        dark = Boolean(band && bandOverlapsHeader(band));
      } else if (pathname === "/nosotros") {
        const band = document.getElementById("nosotros-dark");
        dark = Boolean(band && bandOverlapsHeader(band));
      }
      setOnDarkBand(dark);
    };

    const schedule = () => {
      if (raf) return;
      raf = window.requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);

    const observeIds =
      pathname === "/"
        ? ["firmus-accent-band"]
        : pathname === "/nosotros"
          ? ["nosotros-dark"]
          : [];
    const io =
      observeIds.length > 0
        ? new IntersectionObserver(schedule, {
            root: null,
            rootMargin: "0px",
            threshold: [0, 0.02, 0.08, 0.2, 0.4, 0.6, 0.8, 1],
          })
        : undefined;
    for (const id of observeIds) {
      const el = document.getElementById(id);
      if (el) io?.observe(el);
    }

    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      io?.disconnect();
    };
  }, [pathname]);

  const links = [
    { href: "/nosotros", label: t.nav.about },
    { href: "/#portfolio", label: t.nav.hotels },
    { href: "/#servicios", label: t.nav.services },
    { href: "/#contacto", label: t.nav.contact },
  ];

  /** Clear header over the dark photo hero needs light nav text */
  const overDarkHero = pathname === "/" && !solid && !onDarkBand;
  const lightChrome = overDarkHero || onDarkBand;
  const useLightLogo = lightChrome;

  const onSectionClick = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    if (pathname !== "/") return;
    const match = SECTION_LINKS.find((l) => l.href === href);
    if (!match) return;
    e.preventDefault();
    scrollToSection(match.id);
    setMenuOpen(false);
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <header
      className={`site-header pointer-events-auto fixed inset-x-0 top-0 z-[70] transition-[background-color,box-shadow,border-color,backdrop-filter] duration-300 ease-out ${
        onDarkBand
          ? "site-header--orange"
          : solid
            ? "site-header--solid"
            : "site-header--clear"
      }`}
      data-solid={solid ? "true" : "false"}
      data-dark={onDarkBand ? "true" : "false"}
    >
      <div
        className={`border-b transition-[background-color,border-color,box-shadow,backdrop-filter,color] duration-300 ease-out ${
          onDarkBand
            ? "border-white/15 bg-[var(--portfolio-ink)] shadow-[0_10px_32px_rgba(0,0,0,0.28)] backdrop-blur-md"
            : solid
              ? "border-[var(--line)] bg-[rgba(255,255,255,0.96)] shadow-[0_8px_28px_rgba(26,23,20,0.06)] backdrop-blur-md"
              : "border-transparent bg-transparent shadow-none backdrop-blur-0"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-5 py-3 md:gap-4 md:px-8 md:py-3.5">
          <Link
            href="/"
            onClick={closeMenu}
            className={`relative block h-[44px] w-[160px] shrink-0 sm:h-[52px] sm:w-[196px] md:h-[60px] md:w-[240px] ${
              overDarkHero ? "drop-shadow-[0_4px_16px_rgba(0,0,0,0.35)]" : ""
            }`}
            aria-label="Firmus Costa Rica — Boutique Hotel Consulting"
          >
            <Image
              src="/brand/logo-firmus.png"
              alt="Firmus Costa Rica"
              fill
              className={`object-contain object-left transition-opacity duration-300 ${
                useLightLogo ? "opacity-0" : "opacity-100"
              }`}
              sizes="240px"
              priority
            />
            <Image
              src="/brand/logo-firmus-on-dark.png"
              alt=""
              fill
              aria-hidden
              className={`object-contain object-left transition-opacity duration-300 ${
                useLightLogo ? "opacity-100" : "opacity-0"
              }`}
              sizes="240px"
              priority
            />
          </Link>
          <nav
            className="hidden items-center gap-6 xl:flex"
            aria-label={t.nav.aria}
          >
            {links.map((link) => {
              const active =
                link.href === "/nosotros" && pathname === "/nosotros";
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={(e) => onSectionClick(e, link.href)}
                  className={`text-sm transition-colors ${
                    active
                      ? onDarkBand
                        ? "text-white"
                        : "text-[var(--accent)]"
                      : lightChrome
                        ? "text-white/85 hover:text-white"
                        : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
          <div className="flex items-center gap-2 sm:gap-3">
            <LanguageSwitcher overDark={lightChrome} />
            <Link
              href="/#contacto"
              onClick={(e) => {
                onSectionClick(e, "/#contacto");
                closeMenu();
              }}
              className={`hidden rounded-full px-3 py-2 text-sm font-semibold transition-transform hover:scale-[1.02] sm:inline-flex sm:px-4 ${
                onDarkBand
                  ? "bg-white text-[var(--accent)] shadow-sm"
                  : "bg-[var(--accent)] text-white"
              }`}
            >
              {t.nav.talk}
            </Link>
            <button
              type="button"
              className={`inline-flex h-10 w-10 items-center justify-center rounded-full border xl:hidden ${
                lightChrome
                  ? "border-white/35 text-white"
                  : "border-[var(--line)] text-[var(--text-primary)]"
              }`}
              aria-expanded={menuOpen}
              aria-controls={menuId}
              aria-label={menuOpen ? t.nav.closeMenu : t.nav.openMenu}
              onClick={() => setMenuOpen((v) => !v)}
            >
              <span className="sr-only">
                {menuOpen ? t.nav.closeMenu : t.nav.openMenu}
              </span>
              <span className="relative block h-3.5 w-4" aria-hidden>
                <span
                  className={`absolute left-0 block h-0.5 w-full rounded-full bg-current transition-transform duration-200 ${
                    menuOpen ? "top-1.5 rotate-45" : "top-0"
                  }`}
                />
                <span
                  className={`absolute left-0 top-1.5 block h-0.5 w-full rounded-full bg-current transition-opacity duration-200 ${
                    menuOpen ? "opacity-0" : "opacity-100"
                  }`}
                />
                <span
                  className={`absolute left-0 block h-0.5 w-full rounded-full bg-current transition-transform duration-200 ${
                    menuOpen ? "top-1.5 -rotate-45" : "top-3"
                  }`}
                />
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile nav drawer */}
      <div
        id={menuId}
        className={`xl:hidden ${menuOpen ? "pointer-events-auto" : "pointer-events-none"}`}
      >
        <button
          type="button"
          className={`fixed inset-0 z-[60] bg-black/45 transition-opacity duration-300 ${
            menuOpen ? "opacity-100" : "opacity-0"
          }`}
          aria-hidden={!menuOpen}
          tabIndex={menuOpen ? 0 : -1}
          onClick={closeMenu}
        />
        <nav
          className={`fixed inset-x-0 top-[var(--header-h)] z-[65] origin-top border-b border-[var(--line)] bg-white px-5 py-5 shadow-[0_16px_40px_rgba(0,0,0,0.14)] transition-[opacity,transform] duration-300 ease-out md:px-8 ${
            menuOpen
              ? "translate-y-0 opacity-100"
              : "pointer-events-none -translate-y-2 opacity-0"
          }`}
          aria-label={t.nav.aria}
          aria-hidden={!menuOpen}
        >
          <ul className="flex flex-col gap-1">
            {links.map((link) => {
              const active =
                link.href === "/nosotros" && pathname === "/nosotros";
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={(e) => onSectionClick(e, link.href)}
                    className={`block rounded-xl px-3 py-3 text-base transition-colors ${
                      active
                        ? "bg-[rgba(239,64,35,0.08)] font-semibold text-[var(--accent)]"
                        : "text-[var(--text-primary)] hover:bg-[rgba(26,23,20,0.04)]"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <Link
            href="/#contacto"
            onClick={(e) => {
              onSectionClick(e, "/#contacto");
              closeMenu();
            }}
            className="mt-4 flex w-full items-center justify-center rounded-full bg-[var(--accent)] px-4 py-3 text-sm font-semibold text-white"
          >
            {t.nav.talk}
          </Link>
        </nav>
      </div>

      <div
        className="pointer-events-none h-[2px] w-full"
        aria-hidden
        style={{
          background: "transparent",
          transformOrigin: "left center",
        }}
      >
        <div
          style={{
            height: "100%",
            width: "100%",
            transform: `scaleX(${scrollProgress})`,
            transformOrigin: "left center",
            backgroundColor: "var(--accent)",
          }}
        />
      </div>
    </header>
  );
}
