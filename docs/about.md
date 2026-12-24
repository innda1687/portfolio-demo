# Сторінка «Про мене» (`/about`)

Призначення: детальна історія та досвід роботи, якого на головній немає.

Файл сторінки: `app/about/page.tsx`. Тексти: `app/content.ts` (блок `about` та спільні з головною рядки). Шапка й підвал спільні, див. [layout.md](layout.md).

## Блоки зверху вниз

| Блок | Файл у `components/sections/` | Що в ньому |
| --- | --- | --- |
| Вступ | `AboutIntro.tsx` | Мітка «About me», заголовок, повна історія, галузі, картка «7+ yrs» з Behance та LinkedIn |
| Досвід | `AboutExperience.tsx` | Чотири місця роботи за 2012–2026; опис Global Teams тут докладніший |
| Контакти | `AboutContact.tsx` | Темна картка: «Email me», LinkedIn, Behance і «All contact options» на `/contact` |

## Відступи

Від меню до першого блоку 64 px (`-mt-4 pt-section-sm`), між блоками `section-sm`.
