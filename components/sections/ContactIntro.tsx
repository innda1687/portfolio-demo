"use client";

import { useLanguage } from "@/app/LanguageProvider";

/** Верх сторінки «Контакти»: заголовок і підзаголовок на всю ширину контенту. */
export function ContactIntro() {
  const { t } = useLanguage();
  return (
    <section id="contact-intro" aria-labelledby="contact-title" className="scroll-mt-section">
      <p className="font-mono text-label uppercase text-ink-muted">{t.contactPage.introLabel}</p>
      <h1 id="contact-title" className="mt-3 text-heading text-ink md:text-display-sm">
        {t.contactPage.title}
      </h1>
      <p className="mt-4 text-lead text-ink-muted">{t.contactPage.subtitle}</p>
    </section>
  );
}
