"use client";

import { useLanguage } from "@/app/LanguageProvider";
import { RequestForm } from "@/app/RequestForm";

/** Та сама форма заявки, що на головній. Від lg заголовок ліворуч, форма праворуч. */
export function ContactForm() {
  const { t } = useLanguage();
  return (
    <section
      id="contact-form"
      aria-labelledby="contact-form-title"
      className="grid scroll-mt-section gap-8 rounded-card bg-surface p-6 md:p-8 lg:grid-cols-5"
    >
      <div className="lg:col-span-2">
        <p className="font-mono text-label uppercase text-ink-muted">{t.contactPage.formLabel}</p>
        <h2 id="contact-form-title" className="mt-3 text-heading text-ink">
          {t.contactPage.formTitle}
        </h2>
      </div>
      <div className="lg:col-span-3">
        <RequestForm t={t.form} />
      </div>
    </section>
  );
}
