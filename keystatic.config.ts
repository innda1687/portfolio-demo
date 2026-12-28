import { collection, config, fields } from "@keystatic/core";

/* На живому сайті правки з /keystatic комітяться в GitHub, локально пишуться у файли проєкту.
   NEXT_PUBLIC_KEYSTATIC_GITHUB=1 вмикає GitHub-режим і локально (потрібно, щоб створити GitHub App). */
const useGitHub =
  process.env.NODE_ENV === "production" || process.env.NEXT_PUBLIC_KEYSTATIC_GITHUB === "1";

export default config({
  /* Без branchPrefix: Keystatic відкриває гілку за замовчуванням (main) і зберігає прямо в неї. */
  storage: useGitHub
    ? { kind: "github", repo: { owner: "innda1687", name: "portfolio-demo" } }
    : { kind: "local" },
  collections: {
    cases: collection({
      label: "Кейси",
      slugField: "name",
      path: "content/cases/*",
      columns: ["name", "type", "order"],
      schema: {
        name: fields.slug({ name: { label: "Назва", validation: { isRequired: true } } }),
        /* Значення мають збігатися з ключами workTypes у app/content.ts: звідти беруться переклади. */
        type: fields.select({
          label: "Тип роботи",
          options: [
            { label: "Логотип", value: "logo" },
            { label: "Пакування", value: "packaging" },
            { label: "E-commerce", value: "ecommerce" },
            { label: "Дашборд", value: "dashboard" },
          ],
          defaultValue: "logo",
        }),
        order: fields.integer({
          label: "Порядок",
          description: "Менше число стоїть раніше.",
          defaultValue: 100,
          validation: { isRequired: true },
        }),
        cover: fields.image({
          label: "Обкладинка",
          description: "Горизонтальна, приблизно 1182 × 640 пікселів.",
          directory: "public/images/cases",
          publicPath: "/images/cases/",
          validation: { isRequired: true },
        }),
        link: fields.url({ label: "Посилання", description: "Порожнє поле веде на Behance." }),
      },
    }),
  },
});
