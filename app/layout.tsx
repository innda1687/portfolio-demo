import type { Metadata } from "next";
import { Suspense } from "react";
import { fontVariables } from "./fonts";
import "./globals.css";
import { LanguageProvider } from "./LanguageProvider";
import { PreviewNotice } from "./preview/PreviewNotice";
import { SiteFooter } from "./SiteFooter";
import { SiteFrame } from "./SiteFrame";
import { SiteHeader } from "./SiteHeader";

export const metadata: Metadata = {
  title: "Diana Luppu — UX/UI & Brand Designer",
  description: "Portfolio of Diana Luppu, UX/UI & Brand Designer based between Denmark and Ukraine.",
};

/* Ставить збережену тему до першого малювання, щоб сторінка не блимала світлою. */
const themeScript = `try{if(localStorage.getItem("theme")==="dark")document.documentElement.dataset.theme="dark"}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={fontVariables.join(" ")} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        {/* Адрес усередині /keystatic наперед не знаємо, а мова й обгортка читають usePathname:
            межа Suspense дає зібрати такі адреси. Звичайні сторінки вона не затримує. */}
        <Suspense>
          <LanguageProvider>
            {/* Спільна обгортка сторінки: поля й ширина контенту. Шапка і футер лише тут. */}
            <SiteFrame
              header={
                <>
                  <PreviewNotice />
                  <SiteHeader />
                </>
              }
              footer={<SiteFooter />}
            >
              {children}
            </SiteFrame>
          </LanguageProvider>
        </Suspense>
      </body>
    </html>
  );
}
