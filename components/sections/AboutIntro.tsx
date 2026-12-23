"use client";

import { useLanguage } from "@/app/LanguageProvider";
import { BEHANCE, LINKEDIN, industries } from "@/app/content";
import { Button } from "@/components/Button";
import { InfoCard } from "@/components/InfoCard";

/** Верх сторінки «Про мене»: заголовок, коротка історія, галузі й картка з профілями. */
export function AboutIntro() {
  const { t } = useLanguage();
  return (
    <section aria-labelledby="about-page-title">
      <p className="font-mono text-label uppercase text-ink-muted">{t.about.introLabel}</p>
      <h1 id="about-page-title" className="mt-3 text-heading text-ink md:text-display-sm">
        {t.aboutTitle.map((line) => (
          <span key={line} className="block">
            {line}
          </span>
        ))}
      </h1>
      <div className="mt-8 grid gap-4 lg:grid-cols-3">
        <div className="flex flex-col gap-6 rounded-card bg-surface p-8 lg:col-span-2">
          <p className="font-mono text-label uppercase text-link">{t.storyLabel}</p>
          <p className="text-lead text-ink-muted">{t.story}</p>
          <p className="mt-auto font-mono text-label uppercase text-link">{industries}</p>
        </div>
        <InfoCard tone="sand" accentLabel label={t.expLabel} title={t.expNum} text={t.expText}>
          <Button href={BEHANCE} target="_blank" variant="link" arrow>
            Behance
          </Button>
          <Button href={LINKEDIN} target="_blank" variant="link" arrow>
            LinkedIn
          </Button>
        </InfoCard>
      </div>
    </section>
  );
}
