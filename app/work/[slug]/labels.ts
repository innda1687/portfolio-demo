import type { Language } from "@/components/LanguageSwitcher";

/** Підписи сторінки кейсу трьома мовами. */
export const caseLabels: Record<
  Language,
  { back: string; problem: string; process: string; solution: string; result: string }
> = {
  en: { back: "All work", problem: "Problem", process: "Process", solution: "Solution", result: "Result" },
  dk: { back: "Alle arbejder", problem: "Udfordring", process: "Proces", solution: "Løsning", result: "Resultat" },
  ua: { back: "Усі роботи", problem: "Проблема", process: "Процес", solution: "Рішення", result: "Результат" },
};
