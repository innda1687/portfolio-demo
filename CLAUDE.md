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

- Фони й лінії: `canvas`, `surface`, `surface-sage`, `surface-sand`, `surface-muted`, `line`.
- Текст: `ink`, `ink-muted`; на головній кнопці фон `inverse`, текст `on-inverse`.
- Акцент: `accent` — декор і заливка основної кнопки (`accent-hover` при наведенні, текст `on-accent`); для акцентного тексту `accent-text`.
- Стани: `danger`, `success`, `success-dot`.
- Межа поля форми й кнопки без заливки: `ink-muted`, не `line`.
- Текстові стилі: `text-display`, `display-sm`, `heading`, `title`, `lead`, `body`, `button`, `caption`, `label` (з `font-mono uppercase`).
- Радіуси: `rounded-control`, `rounded-card`. Пропорції: `aspect-portrait`, `aspect-cover`.
- Відступи: кроки 2, 3, 4, 6, 8; між секціями `section` / `section-sm`; ширина `max-w-content`.
- Темна тема: `data-theme="dark"` на `<html>`, назви токенів ті самі.

## Компоненти

Лежать у `components/`, поруч у кожного одна історія з Controls і docs. Параметри й приклади: Storybook, вкладка Docs. Перш ніж робити новий елемент, перевір, чи немає готового.

- `Button` — дії й помітні переходи; `primary` / `secondary`, `md` / `lg`.
- `FormField` — поле форми з підписом і станом помилки.
- `WorkCard` — клікабельна картка роботи; обкладинки з `assets/`.
- `Navigation` — меню сайту; на вузькому екрані кнопка з меню поверх сторінки.

## Правила

Заповнимо далі.

## Посилання

- План сайту: [docs/plan-saytu-portfolio.md](docs/plan-saytu-portfolio.md)
