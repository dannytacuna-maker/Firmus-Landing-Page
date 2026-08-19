import type { Metadata } from "next";
import { Manrope, Syne } from "next/font/google";
import { HashScroll } from "@/components/HashScroll";
import { LanguageProvider } from "@/components/LanguageProvider";
import "./globals.css";

const syne = Syne({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const manrope = Manrope({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Firmus Costa Rica | Representación y mercadeo hotelero",
  description:
    "Consultoría y representación para hoteles en Costa Rica. Promoción ante agencias y mayoristas en USA y Europa.",
  icons: {
    icon: [
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/brand/favicon.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    title: "Firmus Costa Rica",
    description:
      "Representación hotelera, imagen corporativa y promoción comercial en Costa Rica.",
    locale: "es_CR",
    type: "website",
    images: [{ url: "/brand/logo-firmus-og.png" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${syne.variable} ${manrope.variable} h-full`}>
      <body className="min-h-full antialiased atmosphere">
        <LanguageProvider>
          <HashScroll />
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
