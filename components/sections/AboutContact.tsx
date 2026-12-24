"use client";

import { useLanguage } from "@/app/LanguageProvider";
import { BEHANCE, EMAIL, LINKEDIN } from "@/app/content";
import { Button } from "@/components/Button";
import { ContactCard } from "@/components/ContactCard";

/** Контакти: темна картка з поштою та профілями. Форма заявки лишається на головній. */
export function AboutContact() {
  const { t } = useLanguage();
  return (
    <section aria-labelledby="about-contact-title">
      <ContactCard
        titleId="about-contact-title"
        label={t.about.contactLabel}
        title={t.contactTitle}
        titleAccent={t.contactTitleAccent}
        text={t.contactText}
      >
        <div className="flex flex-wrap gap-3">
          <Button href={`mailto:${EMAIL}`} arrow>
            {t.emailMe}
          </Button>
          <Button href={LINKEDIN} target="_blank" variant="secondary" arrow>
            LinkedIn
          </Button>
          <Button href={BEHANCE} target="_blank" variant="secondary" arrow>
            Behance
          </Button>
          <Button href="/contact" variant="secondary" arrow>
            {t.contactMore}
          </Button>
        </div>
      </ContactCard>
    </section>
  );
}
