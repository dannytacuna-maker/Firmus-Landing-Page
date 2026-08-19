"use client";

import { FormEvent, useState } from "react";
import { SectionDepth } from "@/components/SectionDepth";
import { useLanguage } from "@/components/LanguageProvider";
import { WhatsAppIcon } from "@/components/SocialIcons";
import { INFO_EMAIL, WA_DISPLAY, whatsappHref } from "@/lib/contact";

export function Contact() {
  const { t, locale } = useLanguage();
  const [sent, setSent] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") || "");
    const email = String(data.get("email") || "");
    const phone = String(data.get("phone") || "");
    const message = String(data.get("message") || "");
    const subject = encodeURIComponent(`${t.contact.mailSubject} — ${name}`);
    const body = encodeURIComponent(
      `${t.contact.mailName}: ${name}\n${t.contact.mailEmail}: ${email}\n${t.contact.mailPhone}: ${phone}\n\n${message}`,
    );
    window.location.href = `mailto:allan.ortega@firmuscr.com?subject=${subject}&body=${body}`;
    setSent(true);
  }

  const waHref = whatsappHref(locale);

  return (
    <section id="contacto" className="relative border-t border-[var(--line)]">
      <SectionDepth variant="panel" />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_45%_at_15%_30%,rgba(239,64,35,0.07),transparent_60%)]"
        aria-hidden
      />
      <div className="relative mx-auto grid max-w-7xl gap-12 px-5 py-20 md:px-8 md:py-28 lg:grid-cols-2">
        <div>
          <p className="text-xs tracking-[0.22em] text-[var(--accent)] uppercase">
            {t.contact.eyebrow}
          </p>
          <h2 className="font-display mt-3 text-3xl font-semibold tracking-tight md:text-5xl">
            {t.contact.title}
          </h2>
          <p className="mt-4 max-w-md text-[var(--text-muted)] md:text-lg">
            {t.contact.support}
          </p>

          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-white transition-transform hover:scale-[1.02]"
          >
            <WhatsAppIcon className="h-4 w-4" />
            {t.contact.whatsappLabel}
          </a>
          <p className="mt-4 text-sm text-[var(--text-muted)]">
            <a
              href={`mailto:${INFO_EMAIL}`}
              className="text-[var(--accent)] hover:underline"
            >
              {INFO_EMAIL}
            </a>
            <span className="mx-2 text-[var(--line)]">·</span>
            <span>{WA_DISPLAY}</span>
          </p>
        </div>

        <form
          onSubmit={onSubmit}
          className="surface-panel space-y-5 rounded-2xl p-6 md:p-8"
        >
          <label className="block">
            <span className="text-xs tracking-[0.16em] text-[var(--text-muted)] uppercase">
              {t.contact.name}
            </span>
            <input
              required
              name="name"
              className="mt-2 w-full border-b border-[var(--line)] bg-transparent py-3 text-[var(--text-primary)] outline-none transition-colors focus:border-[var(--accent)]"
            />
          </label>
          <label className="block">
            <span className="text-xs tracking-[0.16em] text-[var(--text-muted)] uppercase">
              {t.contact.email}
            </span>
            <input
              required
              type="email"
              name="email"
              className="mt-2 w-full border-b border-[var(--line)] bg-transparent py-3 text-[var(--text-primary)] outline-none transition-colors focus:border-[var(--accent)]"
            />
          </label>
          <label className="block">
            <span className="text-xs tracking-[0.16em] text-[var(--text-muted)] uppercase">
              {t.contact.phone}
            </span>
            <input
              name="phone"
              className="mt-2 w-full border-b border-[var(--line)] bg-transparent py-3 text-[var(--text-primary)] outline-none transition-colors focus:border-[var(--accent)]"
            />
          </label>
          <label className="block">
            <span className="text-xs tracking-[0.16em] text-[var(--text-muted)] uppercase">
              {t.contact.message}
            </span>
            <textarea
              required
              name="message"
              rows={4}
              className="mt-2 w-full resize-y border-b border-[var(--line)] bg-transparent py-3 text-[var(--text-primary)] outline-none transition-colors focus:border-[var(--accent)]"
            />
          </label>
          <button
            type="submit"
            className="mt-2 inline-flex w-full items-center justify-center rounded-full border border-[var(--line)] px-6 py-3 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] sm:w-auto"
          >
            {t.contact.submit}
          </button>
          {sent ? (
            <p className="text-sm text-[var(--accent)]" role="status">
              {t.contact.sent}
            </p>
          ) : null}
        </form>
      </div>
    </section>
  );
}
