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

/** Канали зв’язку: пошта посиланням, кнопка копіювання, профілі. Від lg у рядок, нижче одне під одним. */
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
      className="flex scroll-mt-section flex-col gap-6 lg:flex-row lg:flex-wrap lg:items-center lg:gap-4"
    >
      <p className="text-title text-ink">
        <a
          href={`mailto:${EMAIL}`}
          className="underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
        >
          {EMAIL}
        </a>
      </p>
      <div className="flex flex-wrap items-center gap-4">
        <div className="w-full lg:w-auto">
          <Button variant="primary" fullWidth onClick={copyEmail}>
            {t.contactPage.copyEmail}
          </Button>
        </div>
        {/* Контейнер є завжди: інакше скрінрідер не прочитає повідомлення. Справа від кнопки; на вузькому екрані під нею. */}
        <p role="status" className="text-caption text-ink-muted empty:hidden">
          {copy === "done" ? t.contactPage.copied : copy === "failed" ? t.contactPage.copyFailed : null}
        </p>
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
    </section>
  );
}
