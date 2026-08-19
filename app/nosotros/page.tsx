import type { Metadata } from "next";
import { NosotrosPage } from "@/components/NosotrosPage";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "Nosotros | Firmus Costa Rica",
  description:
    "Misión, visión y equipo de Firmus Costa Rica: Allan Ortega y Jackie Aguilar.",
};

export default function NosotrosRoute() {
  return (
    <>
      <SiteHeader />
      <NosotrosPage />
      <SiteFooter />
    </>
  );
}
