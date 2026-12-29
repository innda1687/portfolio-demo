"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Button } from "@/components/Button";
import { FloatingMenu } from "@/components/FloatingMenu";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { Navigation } from "@/components/Navigation";
import { ThemeToggle } from "@/components/ThemeToggle";
import { EMAIL } from "./content";
import { useLanguage } from "./LanguageProvider";

/* Reviews — секція головної (коса риска дає працювати з будь-якої сторінки), решта — окремі сторінки. */
const navTargets = ["/work", "/#reviews", "/about", "/contact"];

/** Шапка сайту й плаваюче меню. Стоять у app/layout.tsx, сторінки їх не повторюють. */
export function SiteHeader() {
  const { language, setLanguage, t } = useLanguage();
  /* Виділяється лише сторінка: на головній жоден пункт не активний. */
  const pathname = usePathname();
  /* На сторінці кейсу виділений пункт Work. */
  const activeHref = pathname.startsWith("/work/") ? "/work" : pathname;
  const navItems = t.nav.map((label, index) => ({ label, href: navTargets[index] }));
  /* Ті самі елементи стоять у шапці й у плаваючому меню. */
  const headerControls = (action: ReactNode) => (
    <>
      <LanguageSwitcher value={language} onChange={setLanguage} label={t.langLabel} />
      <ThemeToggle toDarkLabel={t.toDark} toLightLabel={t.toLight} />
      {action}
    </>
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

  return (
    <>
      <FloatingMenu
        visible={scrolled}
        name="Diana Luppu"
        items={navItems}
        activeHref={activeHref}
        menuLabel={t.menu}
        compactControls={headerControls(null)}
        controls={headerControls(
          <Button href={`mailto:${EMAIL}`} arrow>
            {t.emailMe}
          </Button>,
        )}
      />
      <header
        ref={headerRef}
        className="mt-3 mb-4 flex flex-wrap items-center justify-between gap-4 rounded-card bg-surface py-2 pr-2 pl-6 lg:rounded-control"
      >
        <p className="order-1 text-title whitespace-nowrap text-ink">Diana Luppu</p>
        <div className="order-2 md:order-3 lg:order-2">
          <Navigation items={navItems} activeHref={activeHref} menuLabel={t.menu} compactControls={headerControls(null)} />
        </div>
        {/* На телефоні мови й тема лежать у відкритому меню. */}
        <div className="order-3 hidden items-center gap-3 md:order-2 md:ml-auto md:flex lg:order-3 lg:ml-0 lg:gap-6">
          {headerControls(
            /* На телефоні місця немає: пошта є в панелі заявки та на /contact. */
            <div className="hidden md:block">
              <Button href={`mailto:${EMAIL}`} arrow>
                {t.emailMe}
              </Button>
            </div>,
          )}
        </div>
      </header>
    </>
  );
}
