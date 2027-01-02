import { collection, config, fields } from "@keystatic/core";

/* На живому сайті правки з /keystatic комітяться в GitHub, локально пишуться у файли проєкту.
   NEXT_PUBLIC_KEYSTATIC_GITHUB=1 вмикає GitHub-режим і локально (потрібно, щоб створити GitHub App). */
const useGitHub =
  process.env.NODE_ENV === "production" || process.env.NEXT_PUBLIC_KEYSTATIC_GITHUB === "1";

/* Текст трьома мовами; ключі збігаються з мовами перемикача. Без перекладу видно англійський. */
const translated = (label: string) =>
  fields.object(
    {
      en: fields.text({ label: "English", multiline: true }),
      dk: fields.text({ label: "Dansk", multiline: true }),
      ua: fields.text({ label: "Українська", multiline: true }),
    },
    { label },
  );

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
      columns: ["name", "type", "order", "date", "draft"],
      /* Кнопка превʼю в адмінці: відкриває кейс на сайті разом із чернетками. */
      previewUrl: "/preview/start?to=/work/{slug}",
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
        draft: fields.checkbox({ label: "Чернетка", description: "Відвідувачі не бачать кейс, доки позначка стоїть." }),
        date: fields.date({ label: "Дата", description: "На головній стоять чотири найновіші. Без дати — за порядком." }),
        cover: fields.image({
          label: "Обкладинка",
          description: "Для карток і для верху сторінки кейсу. Горизонтальна, приблизно 1182 × 640 пікселів.",
          directory: "public/images/cases",
          publicPath: "/images/cases/",
          validation: { isRequired: true },
        }),
        link: fields.url({ label: "Посилання на Behance", description: "Порожнє поле веде на профіль." }),
        /* Розділи сторінки /work/slug. Поки всі порожні й галереї немає, картка веде на Behance. */
        /* Картки праворуч від обкладинки на сторінці кейсу. Порожні поля не показуються; рік береться з «Дати». */
        client: fields.text({ label: "Клієнт" }),
        role: fields.text({ label: "Роль", description: "Наприклад: UX/UI Designer." }),
        numberValue: fields.text({ label: "У цифрах: число", description: "Наприклад: 20. Порожнє поле ховає картку." }),
        numberText: translated("У цифрах: підпис"),
        problem: translated("Проблема"),
        process: translated("Процес"),
        solution: translated("Рішення"),
        result: translated("Результат"),
        gallery: fields.array(
          fields.object({
            image: fields.image({
              label: "Зображення",
              directory: "public/images/cases",
              publicPath: "/images/cases/",
              validation: { isRequired: true },
            }),
            alt: fields.text({ label: "Опис зображення", description: "Для читачів екрана, англійською." }),
          }),
          { label: "Галерея", itemLabel: (item) => item.fields.alt.value || "Зображення" },
        ),
      },
    }),
  },
});
