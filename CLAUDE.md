@AGENTS.md

# portfolio-demo

Сайт-портфоліо UX/UI дизайнера.

## Стек

- Next.js (App Router)
- TypeScript
- Tailwind

## Робота з Git

- Уся робота в гілці `main`.
- Нових гілок не створюй, поки я прямо не попрошу.
- Пуш у `main` публікує сайт, тому перед пушем питай мене.

## Токени

Значення живуть тільки в `@theme` у `app/globals.css`. Перегляд: `npm run storybook`, сторінка Foundations/Tokens.

- Фони й лінії: `canvas`, `surface`, `surface-sage`, `surface-sand`, `surface-muted`, `line`; `surface-contact` — темна картка контактів (однакова в обох темах).
- Текст: `ink`, `ink-muted`; на головній кнопці фон `inverse`, текст `on-inverse`.
- Акцент: `accent` — декор і заливка основної кнопки (`accent-hover` при наведенні, текст `on-accent`); для акцентного тексту `accent-text`.
- Стани: `danger`, `success`, `success-dot`; фон позначки статусу `status`, пульсація `animate-status-pulse`.
- Перемикачі в шапці: `neutral-line`, `neutral-text`, `neutral-strong`, `on-neutral-strong`. Посилання на профілі: `link`.
- Межа поля форми: `ink-muted`, не `line`. Кнопка без заливки (`secondary`): світла `neutral-line`, як у макеті.
- Текстові стилі: `text-display`, `display-sm`, `heading`, `title`, `lead`, `body`, `button`, `caption`, `label` (з `font-mono uppercase`).
- Радіуси: `rounded-control`, `rounded-card`. Пропорції: `aspect-portrait`, `aspect-cover`.
- Відступи: кроки 2, 3, 4, 6, 8; між секціями `section` / `section-sm`; ширина `max-w-content`.
- Темна тема: `data-theme="dark"` на `<html>`, назви токенів ті самі.

## Компоненти

Лежать у `components/`, поруч у кожного одна історія з Controls і docs. Параметри й приклади: Storybook, вкладка Docs. Перш ніж робити новий елемент, перевір, чи немає готового.

- `Button` — дії й помітні переходи; `primary` / `secondary` / `dark` / `link`, `md` / `lg`.
- `FormField` — поле форми з підписом і станом помилки; `multiline` для повідомлення, `variant="filled"` із підписом усередині, `id` для посилань зі зведення помилок, `errorPrefix` (прихований, типово «Помилка:») перекладається; `hint` — підказка під полем.
- `WorkCard` — клікабельна картка роботи; обкладинки з `assets/`.
- `Navigation` — меню сайту; на вузькому екрані кнопка з меню (сіра межа); на планшеті випадне поверх сторінки, на телефоні на весь екран, і в ньому ще мови й тема (`compactControls`).
- `LanguageSwitcher` — перемикач EN / DK / UA.
- `ThemeToggle` — світла й темна тема.
- `InfoCard` — кольорова картка з міткою й заголовком.
- `Toolkit` — групи інструментів із чипами.
- `RecommendationCard` — картка відгуку; `sage` / `plain` / `sand`.
- `CareerList` — досвід роботи з роками.
- `ContactCard` — темна картка контактів із заголовком і поясненням; головна кнопка (за потреби) передається як `children`.
- `BottomSheet` — кнопка й панель знизу з формою заявки.
- `Footer` — підвал: великий напис, гасло, посилання на сторінки й профілі.
- `FloatingMenu` — плаваюча капсула з меню, коли шапка прокручена; блоки з пунктів меню мають `scroll-mt-section`.

Головний екран: `app/HomeScreen.tsx` (лише вміст сторінки), шапка й підвал у `app/layout.tsx` через `app/SiteHeader.tsx` і `app/SiteFooter.tsx`, мова в `app/LanguageProvider.tsx`, тексти трьома мовами в `app/content.ts`.

## Форма заявки

- Форма: `app/RequestForm.tsx`, відкривається панеллю знизу в секції `#contact`.
- Серверна функція (Server Action): `sendRequest` у `app/actions.ts`. Там перевірки полів і пастка для ботів.
- Лист надсилається через Resend (пакет `resend`). Будь-яка помилка: успіх не показуємо, введене лишається, причина в `console.error` на сервері.
- Ключ у змінній `RESEND_API_KEY`: локально в `.env.local`, на сайті в налаштуваннях Vercel. У код ключ не записуємо.
- Отримувач заявок: змінна `CONTACT_EMAIL`; якщо її немає, пошта з `app/content.ts`. Поки відправник `onboarding@resend.dev`, отримувач має бути поштою акаунта Resend.
- Файли `.env*` не відкриваємо й не читаємо; у Git вони не потрапляють.

## Кейси та Keystatic

- Картки «Вибрані роботи» на головній беруться з `content/cases/*.yaml`, обкладинки з `public/images/cases/`. Поля описані в `keystatic.config.ts`, читає їх `lib/cases.ts`.
- Сторінка кейсу: `/work/<slug>` (`app/work/[slug]/`): обкладинка з картками «Клієнт / Роль / Рік» і «У цифрах», «Проблема», «Процес», «Рішення», «Результат», галерея, посилання на Behance. Тексти кейсу трьома мовами в Keystatic, підписи розділів у `app/work/[slug]/labels.ts`. Картка на головній веде на сторінку, лише коли є текст або галерея.
- Чернетки: прапорець `draft`; на сайті їх видно лише в превʼю (`app/preview/`, меню «Preview» в адмінці). Сторінки беруть кейси через `getCases()`, `generateStaticParams` через `getPublishedCases()`. Докладніше в `docs/work.md`.
- Адмінка: `/keystatic`, без шапки й підвалу (`app/SiteFrame.tsx`). Локально відкривати за `http://127.0.0.1:3000/keystatic`.
- На живому сайті GitHub-режим: збереження комітиться прямо в `main` і публікує сайт. Перед пушем спершу підтягуй ці коміти (`git pull`).
- Локально локальний режим. GitHub-режим на один запуск: `NEXT_PUBLIC_KEYSTATIC_GITHUB=1` разом із `npm run dev`.
- Змінні (локально в `.env`, на сайті у Vercel): `KEYSTATIC_GITHUB_CLIENT_ID`, `KEYSTATIC_GITHUB_CLIENT_SECRET`, `KEYSTATIC_SECRET`, `NEXT_PUBLIC_KEYSTATIC_GITHUB_APP_SLUG`. Без них збірка проходить, а вхід в адмінку на сайті не працює.
- Новий тип роботи додається в `keystatic.config.ts` і в `workTypes` в `app/content.ts`.

## Правила

- Шапка і футер — лише в `app/layout.tsx`, сторінки їх не повторюють.

## Посилання

- План сайту: [docs/plan-saytu-portfolio.md](docs/plan-saytu-portfolio.md)
- Спільне для всіх сторінок (шапка, підвал, обгортка): [docs/layout.md](docs/layout.md)
- Головна `/`: [docs/homepage.md](docs/homepage.md)
- Роботи `/work` і кейси: [docs/work.md](docs/work.md)
- Про мене `/about`: [docs/about.md](docs/about.md)
- Контакти `/contact`: [docs/contact.md](docs/contact.md)
- Storybook на сайті: `/storybook` (збирається разом із сайтом командою `npm run build`; `public/storybook` не редагуй).
