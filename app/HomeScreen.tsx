"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import portrait from "@/assets/portrait.jpg";
import { Button } from "@/components/Button";
import { InfoCard } from "@/components/InfoCard";
import { LanguageSwitcher, type Language } from "@/components/LanguageSwitcher";
import { Navigation } from "@/components/Navigation";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Toolkit } from "@/components/Toolkit";
import { BEHANCE, LINKEDIN, aiTools, content, designTools, htmlLang } from "./content";

/* Розділів сторінки ще немає, тому пункти меню ведуть на профілі. */
const navTargets = [BEHANCE, LINKEDIN, LINKEDIN, LINKEDIN];

export function HomeScreen() {
  const [language, setLanguage] = useState<Language>("en");
  const t = content[language];

  useEffect(() => {
    document.documentElement.lang = htmlLang[language];
    document.title = t.docTitle;
  }, [language, t.docTitle]);

  return (
    <div className="px-4 pb-8 md:px-8">
      <div className="mx-auto max-w-content">
        <header className="flex flex-wrap items-center justify-between gap-4 py-8">
          <p className="order-1 text-title whitespace-nowrap text-ink">Diana Luppu</p>
          <div className="order-2 md:order-3 lg:order-2">
            <Navigation
              items={t.nav.map((label, index) => ({ label, href: navTargets[index] }))}
              menuLabel={t.menu}
            />
          </div>
          <div className="order-3 flex w-full items-center gap-3 md:order-2 md:ml-auto md:w-auto lg:order-3 lg:ml-0 lg:gap-6">
            <LanguageSwitcher value={language} onChange={setLanguage} label={t.langLabel} />
            <ThemeToggle toDarkLabel={t.toDark} toLightLabel={t.toLight} />
            {/* На телефоні кнопка з такою самою дією вже є в головному блоці. */}
            <div className="hidden md:block">
              <Button href={LINKEDIN} target="_blank" arrow>
                {t.emailMe}
              </Button>
            </div>
          </div>
        </header>

        <main className="grid gap-4 lg:grid-cols-3">
          <section className="rounded-card bg-surface p-6 md:p-8 lg:col-span-2 lg:row-span-2">
            <div className="flex items-center gap-4">
              <Image
                src={portrait}
                alt={t.portraitAlt}
                sizes="64px"
                priority
                className="size-16 flex-none rounded-control object-cover"
              />
              <p className="font-mono text-label uppercase text-ink-muted">{t.role}</p>
            </div>
            <h1 className="mt-8 text-display-sm text-ink md:text-display">
              {t.title.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
              <span className="block text-accent">{t.titleAccent}</span>
            </h1>
            <p className="mt-6 text-lead text-ink-muted">{t.intro}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href={LINKEDIN} target="_blank" variant="dark" arrow>
                {t.emailMe}
              </Button>
              <Button href={BEHANCE} target="_blank" variant="secondary" arrow>
                {t.seeWork}
              </Button>
            </div>
          </section>

          <InfoCard
            tone="sage"
            status
            label={t.statusLabel}
            title={t.statusTitle.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
            text={t.statusText}
          />

          <InfoCard tone="sand" label={t.expLabel} title={t.expNum} text={t.expText}>
            <Button href={BEHANCE} target="_blank" variant="link" arrow>
              Behance
            </Button>
            <Button href={LINKEDIN} target="_blank" variant="link" arrow>
              LinkedIn
            </Button>
          </InfoCard>

          <div className="lg:col-span-3">
            <Toolkit
              groups={[
                { label: t.designToolsLabel, tools: designTools },
                { label: t.aiToolsLabel, tools: aiTools },
              ]}
            />
          </div>
        </main>
      </div>
    </div>
  );
}
