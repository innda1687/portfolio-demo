"use client";

import { Footer } from "@/components/Footer";
import { BEHANCE, LINKEDIN } from "./content";
import { useLanguage } from "./LanguageProvider";

/** Підвал сайту. Стоїть в app/layout.tsx, сторінки його не повторюють. */
export function SiteFooter() {
  const { t } = useLanguage();
  return (
    <Footer
      wordmark="Luppu"
      tagline={t.tagline}
      copyright="© 2026 Diana Luppu"
      links={[
        { label: t.nav[0], href: "/work" },
        { label: t.nav[2], href: "/about" },
        { label: t.nav[3], href: "/contact" },
        { label: "Behance", href: BEHANCE },
        { label: "LinkedIn", href: LINKEDIN },
      ]}
    />
  );
}
