"use client";

import { useLanguage } from "@/app/LanguageProvider";
import type { Case } from "@/lib/cases";
import { WorkList } from "./WorkList";

/** Сторінка «Роботи»: усі кейси в порядку поля «Порядок». */
export function WorkScreen({ cases }: { cases: Case[] }) {
  const { t } = useLanguage();
  return (
    <main className="py-6">
      <p className="font-mono text-label uppercase text-ink-muted">{t.workLabel}</p>
      <h1 className="mt-3 text-heading text-ink md:text-display-sm">{t.workTitle}</h1>
      <WorkList cases={cases} />
    </main>
  );
}
