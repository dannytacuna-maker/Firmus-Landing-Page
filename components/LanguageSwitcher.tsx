"use client";

import { useLanguage } from "@/components/LanguageProvider";
import type { Locale } from "@/lib/dictionaries";

export function LanguageSwitcher({
  overDark = false,
}: {
  overDark?: boolean;
}) {
  const { locale, setLocale, t } = useLanguage();

  return (
    <div
      className={`inline-flex items-center rounded-full border p-0.5 ${
        overDark ? "border-white/35" : "border-[var(--line)]"
      }`}
      role="group"
      aria-label={t.lang.switchTo}
    >
      {(["es", "en"] as Locale[]).map((code) => {
        const active = locale === code;
        return (
          <button
            key={code}
            type="button"
            onClick={() => setLocale(code)}
            className={`rounded-full px-2.5 py-1 text-xs tracking-[0.12em] transition-colors ${
              active
                ? "bg-[var(--accent)] text-white"
                : overDark
                  ? "text-white/75 hover:text-white"
                  : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
            }`}
            aria-pressed={active}
          >
            {code === "es" ? t.lang.es : t.lang.en}
          </button>
        );
      })}
    </div>
  );
}
