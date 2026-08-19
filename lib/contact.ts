/** Shared Firmus contact + social endpoints (used by Contact + SiteFooter). */

export const WA_BASE = "https://wa.me/50683379059";
export const WA_DISPLAY = "+506 8337 9059";
export const INFO_EMAIL = "info@firmuscr.com";

export const IG_URL =
  "https://www.instagram.com/firmuscr?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==";
export const FB_URL = "https://www.facebook.com/firmuscr";
export const YT_URL = "https://www.youtube.com/@firmuscostarica296";

export function whatsappHref(locale: "es" | "en") {
  const text =
    locale === "es"
      ? "Hola Firmus, me interesa contactarlos por WhatsApp."
      : "Hello Firmus, I’d like to contact you on WhatsApp.";
  return `${WA_BASE}?text=${encodeURIComponent(text)}`;
}
