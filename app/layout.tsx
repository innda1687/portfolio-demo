import type { Metadata } from "next";
import { fontVariables } from "./fonts";
import "./globals.css";
import { LanguageProvider } from "./LanguageProvider";
import { SiteFooter } from "./SiteFooter";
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
        <LanguageProvider>
          {/* Спільна обгортка сторінки: поля й ширина контенту. Шапка і футер лише тут. */}
          <div id="top" className="px-4 pb-8 md:px-8">
            <div className="mx-auto max-w-content">
              <SiteHeader />
              {children}
              <SiteFooter />
            </div>
          </div>
        </LanguageProvider>
      </body>
    </html>
  );
}
