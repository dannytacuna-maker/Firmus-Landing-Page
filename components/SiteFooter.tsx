"use client";

import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageProvider";
import {
  FacebookIcon,
  InstagramIcon,
  WhatsAppIcon,
  YouTubeIcon,
} from "@/components/SocialIcons";
import {
  FB_URL,
  IG_URL,
  INFO_EMAIL,
  WA_DISPLAY,
  YT_URL,
  whatsappHref,
} from "@/lib/contact";

export function SiteFooter() {
  const { t, locale } = useLanguage();
  const waHref = whatsappHref(locale);
  const members = t.nosotros.members;

  const socials = [
    {
      href: waHref,
      label: t.contact.whatsappLabel,
      Icon: WhatsAppIcon,
      hover: "hover:text-[#25D366]",
    },
    {
      href: IG_URL,
      label: t.contact.instagramLabel,
      Icon: InstagramIcon,
      hover: "hover:text-[#E1306C]",
    },
    {
      href: FB_URL,
      label: t.contact.facebookLabel,
      Icon: FacebookIcon,
      hover: "hover:text-[#1877F2]",
    },
    {
      href: YT_URL,
      label: t.contact.youtubeLabel,
      Icon: YouTubeIcon,
      hover: "hover:text-[#FF0000]",
    },
  ] as const;

  return (
    <footer className="relative border-t border-[var(--line)] bg-[var(--bg-elevated)]">
      <div className="mx-auto max-w-7xl px-5 py-12 md:px-8 md:py-14">
        <div className="grid gap-10 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-4">
            <Link
              href="/"
              className="relative block h-11 w-[168px]"
              aria-label="Firmus Costa Rica"
            >
              <Image
                src="/brand/logo-firmus.png"
                alt="Firmus Costa Rica"
                fill
                className="object-contain object-left"
                sizes="168px"
              />
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[var(--text-muted)]">
              {t.footer.tagline}
            </p>
            <div className="mt-5 flex items-center gap-3">
              {socials.map(({ href, label, Icon, hover }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className={`inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--line)] text-[var(--text-muted)] transition-colors hover:border-[var(--accent)] ${hover} focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]`}
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          <div className="md:col-span-5">
            <p className="text-xs tracking-[0.2em] text-[var(--accent)] uppercase">
              {t.footer.contactLabel}
            </p>
            <ul className="mt-4 space-y-4">
              {members.map((member) => (
                <li key={member.email}>
                  <p className="font-display text-base font-semibold text-[var(--text-primary)]">
                    {member.name}
                  </p>
                  <p className="text-xs tracking-[0.14em] text-[var(--text-muted)] uppercase">
                    {member.role}
                  </p>
                  <a
                    href={`mailto:${member.email}`}
                    className="mt-1 inline-block text-sm text-[var(--accent)] transition-colors hover:text-[var(--text-primary)]"
                  >
                    {member.email}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs tracking-[0.2em] text-[var(--accent)] uppercase">
              {t.footer.directLabel}
            </p>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href={`mailto:${INFO_EMAIL}`}
                  className="text-[var(--text-primary)] transition-colors hover:text-[var(--accent)]"
                >
                  {INFO_EMAIL}
                </a>
              </li>
              <li>
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--text-primary)] transition-colors hover:text-[var(--accent)]"
                >
                  WhatsApp {WA_DISPLAY}
                </a>
              </li>
              <li>
                <Link
                  href="/nosotros"
                  className="text-[var(--accent)] transition-colors hover:text-[var(--text-primary)]"
                >
                  {t.nav.about} →
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <p className="mt-10 border-t border-[var(--line)] pt-6 text-xs text-[var(--text-muted)]">
          {t.footer.line}
        </p>
      </div>
    </footer>
  );
}
