import type { Language } from "@/components/LanguageSwitcher";

/** Підписи сторінки кейсу трьома мовами. */
export const caseLabels: Record<
  Language,
  { back: string; problem: string; process: string; solution: string; result: string; client: string; role: string; year: string; numbers: string }
> = {
  en: { back: "All work", problem: "Problem", process: "Process", solution: "Solution", result: "Result", client: "Client", role: "Role", year: "Year", numbers: "In numbers" },
  dk: { back: "Alle arbejder", problem: "Udfordring", process: "Proces", solution: "Løsning", result: "Resultat", client: "Kunde", role: "Rolle", year: "År", numbers: "I tal" },
  ua: { back: "Усі роботи", problem: "Проблема", process: "Процес", solution: "Рішення", result: "Результат", client: "Клієнт", role: "Роль", year: "Рік", numbers: "У цифрах" },
};
