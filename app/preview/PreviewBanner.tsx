"use client";

import { useLanguage } from "@/app/LanguageProvider";
import { Button } from "@/components/Button";
import type { Language } from "@/components/LanguageSwitcher";

const labels: Record<Language, { text: string; expired: string; exit: string }> = {
  en: {
    text: "Preview: drafts are visible only to you",
    expired: "Sign in at /keystatic again to see drafts",
    exit: "Exit preview",
  },
  dk: {
    text: "Forhåndsvisning: kun du kan se kladder",
    expired: "Log ind på /keystatic igen for at se kladder",
    exit: "Afslut forhåndsvisning",
  },
  ua: {
    text: "Превʼю: чернетки бачите лише ви",
    expired: "Увійдіть у /keystatic ще раз, щоб бачити чернетки",
    exit: "Вийти з превʼю",
  },
};

export function PreviewBanner({ expired }: { expired: boolean }) {
  const { language } = useLanguage();
  const t = labels[language];
  return (
    <aside className="fixed inset-x-4 bottom-4 z-50 mx-auto flex max-w-content flex-wrap items-center justify-between gap-4 rounded-card border border-neutral-line bg-surface-sand px-6 py-3">
      <p role="status" className="text-body text-ink">
        {expired ? t.expired : t.text}
      </p>
      <form action="/preview/end" method="post">
        <Button type="submit" variant="dark">
          {t.exit}
        </Button>
      </form>
    </aside>
  );
}
