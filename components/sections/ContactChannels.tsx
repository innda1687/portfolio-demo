"use client";

import { useState } from "react";
import { useLanguage } from "@/app/LanguageProvider";
import { BEHANCE, EMAIL, LINKEDIN } from "@/app/content";
import { Button } from "@/components/Button";

/* Файли лежать у public/. Українського резюме немає, тому для UA віддаємо англійське. */
const RESUME = {
  en: "/EN_CV_Digital_Brand_UXUI_Designer_Diana_Luppu.pdf",
  dk: "/DA_CV_Digital_Brand_UXUI_Designer_Diana_Luppu.pdf",
  ua: "/EN_CV_Digital_Brand_UXUI_Designer_Diana_Luppu.pdf",
};

/** Канали зв’язку: пошта текстом, кнопка копіювання, профілі. Від lg у рядок, нижче одне під одним. */
export function ContactChannels() {
  const { t, language } = useLanguage();
  const [copy, setCopy] = useState<"idle" | "done" | "failed">("idle");

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopy("done");
    } catch {
      setCopy("failed");
    }
  };

  return (
    <section
      id="contact-channels"
      aria-label={t.contactPage.channelsLabel}
      className="flex scroll-mt-section flex-col gap-6 rounded-card bg-surface p-6 md:p-8 lg:flex-row lg:flex-wrap lg:items-center lg:gap-4"
    >
      <a href={`mailto:${EMAIL}`} className="text-title text-ink underline">
        {EMAIL}
      </a>
      <div className="lg:flex-none">
        <Button variant="secondary" fullWidth onClick={copyEmail}>
          {t.contactPage.copyEmail}
        </Button>
      </div>
      <div className="flex flex-col gap-4 md:flex-row md:flex-wrap lg:ml-auto lg:flex-nowrap">
        <Button href={RESUME[language]} target="_blank" variant="link" arrow>
          {t.contactPage.resume}
        </Button>
        <Button href={LINKEDIN} target="_blank" variant="link" arrow>
          LinkedIn
        </Button>
        <Button href={BEHANCE} target="_blank" variant="link" arrow>
          Behance
        </Button>
      </div>
      {/* Контейнер є завжди: інакше скрінрідер не прочитає повідомлення. */}
      <p role="status" className="text-caption text-ink-muted empty:hidden">
        {copy === "done" ? t.contactPage.copied : copy === "failed" ? t.contactPage.copyFailed : null}
      </p>
    </section>
  );
}
