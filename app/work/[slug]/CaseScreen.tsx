"use client";

import Image from "next/image";
import { BEHANCE } from "@/app/content";
import { useLanguage } from "@/app/LanguageProvider";
import { Button } from "@/components/Button";
import { InfoCard } from "@/components/InfoCard";
import type { Case } from "@/lib/cases";
import { caseLabels } from "./labels";

const sections = ["problem", "process", "solution", "result"] as const;
const imageSizes = "(max-width: 1279px) 100vw, 1200px";

/** Сторінка кейсу. Порожні розділи й порожню галерею не показуємо. */
export function CaseScreen({ work }: { work: Case }) {
  const { language, t } = useLanguage();
  const labels = caseLabels[language];

  /* Рік беремо з дати кейсу: окремого поля не треба. */
  const facts = [
    [labels.client, work.client.trim()],
    [labels.role, work.role.trim()],
    [labels.year, work.date?.slice(0, 4) ?? ""],
  ].filter(([, value]) => value);
  const numberValue = work.numberValue.trim();
  const numberTranslated = work.numberText[language].trim();
  const numberText = numberTranslated || work.numberText.en.trim();
  const hasAside = facts.length > 0 || numberValue !== "";

  return (
    <main className="flex flex-col gap-4">
      <header className="flex flex-col items-start gap-3 py-6">
        <Button href="/work" variant="secondary">
          {labels.back}
        </Button>
        <p className="mt-6 font-mono text-label uppercase text-ink-muted">{t.workTypes[work.type]}</p>
        <h1 className="text-heading text-ink md:text-display-sm">{work.name}</h1>
      </header>

      <div className="grid gap-4 lg:grid-cols-3">
        <Image
          src={work.cover}
          unoptimized={work.cover.startsWith("/preview/")}
          alt=""
          width={1182}
          height={640}
          sizes="(max-width: 1023px) 100vw, 800px"
          preload
          className="aspect-cover h-auto w-full rounded-card object-cover lg:col-span-2 lg:h-full"
        />
        {hasAside && (
          <div className="flex flex-col gap-4">
            {facts.length > 0 && (
              <dl className="flex-1 divide-y divide-line rounded-card bg-surface px-8 py-4">
                {facts.map(([label, value]) => (
                  <div key={label} className="py-4">
                    <dt className="font-mono text-label uppercase text-ink-muted">{label}</dt>
                    <dd className="mt-2 text-title text-ink">{value}</dd>
                  </div>
                ))}
              </dl>
            )}
            {numberValue && (
              <div className="flex-1">
                <InfoCard
                  tone="sage"
                  label={labels.numbers}
                  title={<span className="text-display">{numberValue}</span>}
                  text={numberText}
                />
              </div>
            )}
          </div>
        )}
      </div>

      {sections.map((section) => {
        /* Немає перекладу: показуємо англійський текст і позначаємо його мову. */
        const translated = work[section][language].trim();
        const text = translated || work[section].en.trim();
        if (!text) return null;
        return (
          <section key={section} className="grid gap-4 rounded-card bg-surface p-6 md:p-8 lg:grid-cols-3">
            <h2 className="text-title text-ink">{labels[section]}</h2>
            <p lang={translated ? undefined : "en"} className="text-lead whitespace-pre-line text-ink-muted lg:col-span-2">
              {text}
            </p>
          </section>
        );
      })}

      {work.gallery.map(({ image, alt }) => image && (
        <Image
          key={image}
          src={image}
          unoptimized={image.startsWith("/preview/")}
          alt={alt}
          width={1182}
          height={640}
          sizes={imageSizes}
          className="h-auto w-full rounded-card"
        />
      ))}

      <div className="mt-4">
        <Button href={work.link ?? BEHANCE} target="_blank" variant="secondary" arrow>
          Behance
        </Button>
      </div>
    </main>
  );
}
