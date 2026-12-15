"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type ReactNode } from "react";
import bleghule from "@/assets/bleghule.png";
import legore from "@/assets/legore.png";
import moli from "@/assets/moli.png";
import optim8 from "@/assets/optim8.png";
import portrait from "@/assets/portrait.jpg";
import rainbowsoffers from "@/assets/rainbowsoffers.png";
import smartgravity from "@/assets/smartgravity.png";
import { BottomSheet } from "@/components/BottomSheet";
import { Button } from "@/components/Button";
import { CareerList } from "@/components/CareerList";
import { ContactCard } from "@/components/ContactCard";
import { FloatingMenu } from "@/components/FloatingMenu";
import { Footer } from "@/components/Footer";
import { InfoCard } from "@/components/InfoCard";
import { LanguageSwitcher, type Language } from "@/components/LanguageSwitcher";
import { Navigation } from "@/components/Navigation";
import { RecommendationCard } from "@/components/RecommendationCard";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Toolkit } from "@/components/Toolkit";
import { WorkCard } from "@/components/WorkCard";
import { RequestForm } from "./RequestForm";
import {
  BEHANCE,
  EMAIL,
  LINKEDIN,
  aiTools,
  career,
  careerYears,
  content,
  designTools,
  htmlLang,
  industries,
  recommendations,
  recommendationTranslations,
} from "./content";

/* Пункти меню ведуть до своїх блоків. */
const navTargets = ["#work", "#reviews", "#about", "#contact"];

/* Порядок як у макеті. Сторінок кейсів ще немає, тому картки ведуть на Behance. */
const works = [
  { name: "SmartGravity", type: "logo", cover: smartgravity },
  { name: "Moli", type: "packaging", cover: moli },
  { name: "Legore", type: "logo", cover: legore },
  { name: "Rainbowsoffers", type: "ecommerce", cover: rainbowsoffers },
  { name: "Optim8", type: "dashboard", cover: optim8 },
  { name: "Bleghule Vingård", type: "packaging", cover: bleghule },
] as const;

export function HomeScreen() {
  const [language, setLanguage] = useState<Language>("en");
  const t = content[language];
  const navItems = t.nav.map((label, index) => ({ label, href: navTargets[index] }));
  /* Ті самі елементи стоять у шапці й у плаваючому меню. */
  const headerControls = (action: ReactNode) => (
    <>
      <LanguageSwitcher value={language} onChange={setLanguage} label={t.langLabel} />
      <ThemeToggle toDarkLabel={t.toDark} toLightLabel={t.toLight} />
      {action}
    </>
  );
  /* Рядок біля кнопок заявки: той самий статус, що й у картці вгорі. */
  const availability = (
    <p className="flex items-center gap-2 text-body text-ink">
      <span aria-hidden="true" className="relative size-2 rounded-control bg-success-dot">
        {/* Хвиля навколо крапки, як у картці вгорі; вимкнена, якщо людина просить менше руху. */}
        <span className="absolute inset-0 rounded-control bg-success-dot opacity-0 motion-safe:animate-status-pulse" />
      </span>
      {t.statusTitle.join(" ")}
    </p>
  );

  /* Плаваюче меню зʼявляється, щойно шапка повністю зникла з екрана. */
  const headerRef = useRef<HTMLElement>(null);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;
    const observer = new IntersectionObserver(([entry]) => setScrolled(!entry.isIntersecting));
    observer.observe(header);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.documentElement.lang = htmlLang[language];
    document.title = t.docTitle;
  }, [language, t.docTitle]);

  return (
    <div id="top" className="px-4 pb-8 md:px-8">
      <FloatingMenu
        visible={scrolled}
        name="Diana Luppu"
        items={navItems}
        menuLabel={t.menu}
        compactControls={headerControls(null)}
        controls={headerControls(
          <Button href={`mailto:${EMAIL}`} arrow>
            {t.emailMe}
          </Button>,
        )}
      />
      <div className="mx-auto max-w-content">
        <header
          ref={headerRef}
          className="mt-3 mb-4 flex flex-wrap items-center justify-between gap-4 rounded-card bg-surface py-2 pr-2 pl-6 lg:rounded-control"
        >
          <p className="order-1 text-title whitespace-nowrap text-ink">Diana Luppu</p>
          <div className="order-2 md:order-3 lg:order-2">
            <Navigation
              items={navItems}
              menuLabel={t.menu}
              compactControls={headerControls(null)}
            />
          </div>
          {/* На телефоні мови й тема лежать у відкритому меню. */}
          <div className="order-3 hidden items-center gap-3 md:order-2 md:ml-auto md:flex lg:order-3 lg:ml-0 lg:gap-6">
            {headerControls(
              /* На телефоні кнопка з такою самою дією вже є в головному блоці. */
              <div className="hidden md:block">
                <Button href={`mailto:${EMAIL}`} arrow>
                  {t.emailMe}
                </Button>
              </div>,
            )}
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
              <Button href={`mailto:${EMAIL}`} variant="dark" arrow>
                {t.emailMe}
              </Button>
              <Button href="#work" variant="secondary" arrow>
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

          <section id="work" aria-labelledby="work-title" className="mt-section-sm scroll-mt-section lg:col-span-3">
            <p className="font-mono text-label uppercase text-ink-muted">{t.workLabel}</p>
            <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
              <h2 id="work-title" className="text-heading text-ink">
                {t.workTitle}
              </h2>
              <p className="font-mono text-label uppercase text-ink-muted">{t.workAside}</p>
            </div>
            <ul className="mt-8 grid gap-x-4 gap-y-8 md:grid-cols-2">
              {works.map((work) => (
                <li key={work.name}>
                  <WorkCard
                    href={BEHANCE}
                    cover={work.cover}
                    title={`${work.name} · ${t.workTypes[work.type]}`}
                    actionLabel={t.viewWork}
                  />
                </li>
              ))}
            </ul>
          </section>

          <section id="reviews" aria-labelledby="reviews-title" className="mt-section-sm scroll-mt-section lg:col-span-3">
            <p className="font-mono text-label uppercase text-ink-muted">{t.reviewsLabel}</p>
            <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
              <h2 id="reviews-title" className="text-heading text-ink">
                {t.reviewsTitle}
              </h2>
              <p className="font-mono text-label uppercase text-ink-muted">{t.reviewsAside}</p>
            </div>
            <ul className="mt-8 grid gap-4 lg:grid-cols-3">
              {recommendations.map((item, index) => (
                <li key={item.name}>
                  <RecommendationCard
                    {...item}
                    {...(language === "en" ? { lang: "en" } : recommendationTranslations[language][index])}
                  />
                </li>
              ))}
            </ul>
          </section>

          <section id="about" aria-labelledby="about-title" className="mt-section-sm scroll-mt-section lg:col-span-3">
            <p className="font-mono text-label uppercase text-ink-muted">{t.aboutLabel}</p>
            <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
              <h2 id="about-title" className="text-heading text-ink">
                {t.aboutTitle.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </h2>
              <p className="font-mono text-label uppercase text-ink-muted">{careerYears}</p>
            </div>
            <div className="mt-8 grid gap-4 lg:grid-cols-5">
              <div className="flex flex-col gap-6 rounded-card bg-surface p-8 lg:col-span-2">
                <p className="font-mono text-label uppercase text-link">{t.storyLabel}</p>
                <p className="text-lead text-ink-muted">{t.story}</p>
                <p className="mt-auto font-mono text-label uppercase text-link">{industries}</p>
              </div>
              <div className="lg:col-span-3">
                <CareerList jobs={career.map((job, index) => ({ ...job, ...t.jobs[index] }))} />
              </div>
            </div>
          </section>

          <section
            id="contact"
            aria-labelledby="contact-title"
            className="mt-section-sm scroll-mt-section lg:col-span-3"
          >
            <ContactCard
              titleId="contact-title"
              label={t.contactLabel}
              title={t.contactTitle}
              titleAccent={t.contactTitleAccent}
              text={t.contactText}
              email={EMAIL}
              linkedinHref={LINKEDIN}
              copyLabel={t.copyEmail}
              copiedLabel={t.copied}
            >
              <BottomSheet
                triggerLabel={t.form.bookCall}
                title={t.form.sheetTitle}
                closeLabel={t.form.close}
                note={availability}
                intro={
                  <>
                    <p className="text-lead text-ink-muted">{t.form.sheetText}</p>
                    <p className="flex flex-wrap gap-4 text-lead">
                      <a href={`mailto:${EMAIL}`} className="underline">
                        {t.emailMe}
                      </a>
                      <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="underline">
                        LinkedIn
                      </a>
                    </p>
                  </>
                }
              >
                <RequestForm t={t.form} note={availability} />
              </BottomSheet>
            </ContactCard>
          </section>
        </main>

        <Footer
          wordmark="Luppu"
          tagline={t.tagline}
          copyright="© 2026 Diana Luppu"
          links={[
            { label: "Behance", href: BEHANCE },
            { label: "LinkedIn", href: LINKEDIN },
          ]}
        />
      </div>
    </div>
  );
}
