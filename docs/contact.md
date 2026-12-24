# Сторінка «Контакти» (`/contact`)

Призначення: усі способи зв'язку, резюме та форма заявки на одній сторінці.

Файл сторінки: `app/contact/page.tsx`. Тексти: `app/content.ts` (блок `contactPage`). Шапка й підвал спільні, див. [layout.md](layout.md).

## Блоки зверху вниз

| Блок | `id` | Файл у `components/sections/` | Що в ньому |
| --- | --- | --- | --- |
| Заголовок | `contact-intro` | `ContactIntro.tsx` | Мітка, заголовок і пояснення на фоні сторінки |
| Канали | `contact-channels` | `ContactChannels.tsx` | Темна картка: пошта (посилання `mailto:`), «Copy email», резюме, LinkedIn, Behance |
| Форма | `contact-form` | `ContactForm.tsx` | Заголовок «Or write here» і `RequestForm`; від `lg` у дві колонки |

## Резюме

Два файли в `public/`: англійський (`EN_…`) і данський (`DA_…`). Для української мови віддається англійський.

## Відступи

Від меню до заголовка 64 px, від заголовка до картки 32 px, від картки до форми 16 px.
