"use client";

import { BEHANCE } from "@/app/content";
import { useLanguage } from "@/app/LanguageProvider";
import { WorkCard } from "@/components/WorkCard";
import type { Case } from "@/lib/cases";

/** Сітка карток кейсів: на головній і на /work. */
export function WorkList({ cases }: { cases: Case[] }) {
  const { t } = useLanguage();
  return (
    <ul className="mt-8 grid gap-x-4 gap-y-8 md:grid-cols-2">
      {/* Картка веде на /work/slug, а поки кейс порожній — на Behance. */}
      {cases.map((work) => (
        <li key={work.slug}>
          <WorkCard
            href={work.hasPage ? `/work/${work.slug}` : (work.link ?? BEHANCE)}
            cover={work.cover}
            title={`${work.name} · ${t.workTypes[work.type]}`}
            actionLabel={t.viewWork}
          />
        </li>
      ))}
    </ul>
  );
}
