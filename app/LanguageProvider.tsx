"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { Language } from "@/components/LanguageSwitcher";
import { content, htmlLang } from "./content";

type LanguageContextValue = {
  language: Language;
  setLanguage: (language: Language) => void;
  /** Тексти вибраної мови. */
  t: (typeof content)[Language];
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

/** Тримає вибрану мову для шапки, футера й сторінок: усі беруть тексти з одного місця. */
export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("en");
  const t = content[language];

  useEffect(() => {
    document.documentElement.lang = htmlLang[language];
    document.title = t.docTitle;
  }, [language, t.docTitle]);

  return <LanguageContext.Provider value={{ language, setLanguage, t }}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const value = useContext(LanguageContext);
  if (!value) throw new Error("useLanguage треба викликати всередині LanguageProvider");
  return value;
}
