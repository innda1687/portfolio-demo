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
      <h2 id="contact-form-title" className="text-display-sm text-ink lg:col-span-2">
        {t.contactPage.formTitle}
      </h2>
      <div className="lg:col-span-3">
        <RequestForm t={t.form} />
      </div>
    </section>
  );
}
