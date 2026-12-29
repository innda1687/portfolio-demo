import type { Language } from "@/components/LanguageSwitcher";

/** Тексти сторінки «Роботи» й блоку останніх кейсів на головній. */
export const workLabels: Record<Language, { docTitle: string; latestTitle: string; all: string }> = {
  en: { docTitle: "Work — Diana Luppu", latestTitle: "Latest work", all: "All work" },
  dk: { docTitle: "Arbejder — Diana Luppu", latestTitle: "Nyeste arbejder", all: "Alle arbejder" },
  ua: { docTitle: "Роботи — Діана Луппу", latestTitle: "Останні роботи", all: "Усі роботи" },
};
