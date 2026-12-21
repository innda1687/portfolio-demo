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
        { label: "Behance", href: BEHANCE },
        { label: "LinkedIn", href: LINKEDIN },
      ]}
    />
  );
}
