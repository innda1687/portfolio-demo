"use client";

import Image from "next/image";
import { BEHANCE } from "@/app/content";
import { useLanguage } from "@/app/LanguageProvider";
import { Button } from "@/components/Button";
import type { Case } from "@/lib/cases";
import { caseLabels } from "./labels";

const sections = ["problem", "process", "solution", "result"] as const;
const imageSizes = "(max-width: 1279px) 100vw, 1200px";

/** Сторінка кейсу. Порожні розділи й порожню галерею не показуємо. */
export function CaseScreen({ work }: { work: Case }) {
  const { language, t } = useLanguage();
  const labels = caseLabels[language];

  return (
    <main className="flex flex-col gap-4">
      <header className="flex flex-col items-start gap-3 py-6">
        <Button href="/work" variant="secondary">
          {labels.back}
        </Button>
        <p className="mt-6 font-mono text-label uppercase text-ink-muted">{t.workTypes[work.type]}</p>
        <h1 className="text-heading text-ink md:text-display-sm">{work.name}</h1>
      </header>

      <Image
        src={work.cover}
        unoptimized={work.cover.startsWith("/preview/")}
        alt=""
        width={1182}
        height={640}
        sizes={imageSizes}
        preload
        className="aspect-cover h-auto w-full rounded-card object-cover"
      />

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
