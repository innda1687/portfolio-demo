"use client";

import { usePathname } from "next/navigation";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { Language } from "@/components/LanguageSwitcher";
import { content, htmlLang } from "./content";
import { workLabels } from "./work/labels";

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
  const pathname = usePathname();

  useEffect(() => {
    /* В адмінки своя назва вкладки й мова. */
    if (pathname.startsWith("/keystatic")) return;
    document.documentElement.lang = htmlLang[language];
    /* Назву вкладки кейса дає metadata: це імʼя проєкту, перекладати нічого. */
    if (pathname.startsWith("/work/")) return;
    const title =
      pathname === "/work" ? workLabels[language].docTitle : pathname === "/about" ? t.about.docTitle : pathname === "/contact" ? t.contactPage.docTitle : t.docTitle;
    const apply = () => {
      if (document.title !== title) document.title = title;
    };
    apply();
    /* Після переходу між сторінками Next ставить англійську назву з metadata: повертаємо переклад. */
    const observer = new MutationObserver(apply);
    observer.observe(document.head, { childList: true, subtree: true, characterData: true });
    return () => observer.disconnect();
  }, [language, pathname, t.docTitle, t.about.docTitle, t.contactPage.docTitle]);

  return <LanguageContext.Provider value={{ language, setLanguage, t }}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const value = useContext(LanguageContext);
  if (!value) throw new Error("useLanguage треба викликати всередині LanguageProvider");
  return value;
}
