"use client";

import { useLanguage } from "@/app/LanguageProvider";
import { career, careerYears } from "@/app/content";
import { CareerList } from "@/components/CareerList";

/** Досвід роботи: місця, роки й що робила. Опис першого місця тут докладніший, ніж на головній. */
export function AboutExperience() {
  const { t } = useLanguage();
  const jobs = career.map((job, index) => ({
    ...job,
    ...t.jobs[index],
    ...(index === 0 ? { text: t.about.globalTeamsText } : {}),
  }));
  return (
    <section aria-labelledby="about-experience-title">
      <p className="font-mono text-label uppercase text-ink-muted">{t.about.experienceLabel}</p>
      <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
        <h2 id="about-experience-title" className="text-heading text-ink">
          {t.about.experienceTitle}
        </h2>
        <p className="font-mono text-label uppercase text-ink-muted">{careerYears}</p>
      </div>
      <div className="mt-8">
        <CareerList jobs={jobs} />
      </div>
    </section>
  );
}
