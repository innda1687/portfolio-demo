import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { FormField } from "./FormField";

const description = `
Поле форми з підписом: один рядок (імʼя, пошта, тема) або багато (повідомлення у формі заявки).

### Параметри

| Параметр | Значення | За замовчуванням |
| --- | --- | --- |
| \`label\` | підпис поля | обовʼязковий |
| \`variant\` | \`outlined\` або \`filled\` | \`outlined\` |
| \`multiline\` | багаторядкове поле | \`false\` |
| \`rows\` | висота багаторядкового поля в рядках | \`5\` |
| \`defaultValue\` | початкове значення | порожньо |
| \`value\`, \`onChange\` | керування значенням з коду | немає |
| \`placeholder\` | приклад заповнення | немає |
| \`hint\` | підказка під полем; поки є помилка, замість неї текст помилки | немає |
| \`error\` | стан помилки | \`false\` |
| \`errorText\` | текст помилки під полем | немає |
| \`errorPrefix\` | прихований префікс помилки, перекладається | \`Помилка:\` |
| \`disabled\` | вимкнене | \`false\` |
| \`type\` | \`text\`, \`email\`, \`tel\` тощо; лише для одного рядка | \`text\` |
| \`autoComplete\` | підказка браузеру для автозаповнення: \`name\`, \`email\`, \`tel\`, \`off\` | немає |
| \`id\` | власний ідентифікатор поля, на нього веде посилання зі зведення помилок | створюється сам |

Також приймає звичайні атрибути поля: \`name\`, \`required\`, \`maxLength\`.

### Варіанти і стани

Вигляд: \`outlined\` (рамка, підпис зверху) і \`filled\` (заливка \`canvas\`, лінія знизу, \`rounded-t-card\`, підпис усередині; \`placeholder\` не діє). Два варіанти: один рядок (пігулка, \`rounded-control\`) і багаторядковий (\`rounded-card\`, висоту можна тягнути вниз). Стани в обох однакові:

- **Default** — межа \`ink-muted\`.
- **Hover** — межа \`ink\`.
- **Focus** — контур \`ink\` навколо поля.
- **Заповнене** — значення кольором \`ink\`, приклад (\`placeholder\`) — \`ink-muted\`.
- **Помилка** — межа й текст \`danger\`, іконка поруч із текстом. Поле позначене \`aria-invalid\`, текст звʼязаний через \`aria-describedby\`. Перед текстом скрінрідер читає \`errorPrefix\`, на екрані його не видно. Показується лише разом з \`errorText\`.
- **Disabled** — фон \`surface-muted\`, текст \`ink-muted\`. Помилка в цьому стані прихована.

### Токени

\`ink\`, \`ink-muted\`, \`danger\`, \`surface\`, \`surface-muted\`, \`text-body\` (підпис), \`text-lead\` (значення), \`text-caption\` (підказка й помилка), \`rounded-control\`, \`rounded-card\`, \`section\` (запас прокрутки над полем), відступи 2, 3, 4.

### Коли використовувати

- **Так:** короткий текст в один рядок; довге повідомлення з \`multiline\`.
- **Ні:** вибір із варіантів.
- Не замінюйте підпис прикладом: \`placeholder\` зникає під час введення.
- На сайті іншою мовою передавайте \`errorPrefix\` разом із \`errorText\` тією самою мовою.

### Як брати в код

\`\`\`tsx
import { FormField } from "@/components/FormField";

<FormField label="Пошта" type="email" name="email" autoComplete="email" required />
<FormField label="Повідомлення" name="message" multiline hint="До 1000 символів." />
<FormField id="email" label="Пошта" type="email" error errorText="Додайте @ в адресу" />
<FormField label="Email" type="email" error errorPrefix="Error:" errorText="Add @ to the address" />

{/* Посилання у зведенні помилок */}
<a href="#email">Додайте @ в адресу</a>
\`\`\`
`;

const meta = {
  title: "Components/FormField",
  component: FormField,
  tags: ["autodocs"],
  parameters: {
    docs: { description: { component: description } },
    controls: {
      include: [
        "label",
        "variant",
        "multiline",
        "rows",
        "defaultValue",
        "placeholder",
        "hint",
        "error",
        "errorText",
        "errorPrefix",
        "disabled",
        "autoComplete",
        "id",
      ],
    },
  },
  argTypes: {
    label: { control: "text" },
    variant: { control: "select", options: ["outlined", "filled"] },
    multiline: { control: "boolean" },
    rows: { control: "number", if: { arg: "multiline" } },
    defaultValue: { control: "text" },
    placeholder: { control: "text" },
    hint: { control: "text" },
    error: { control: "boolean" },
    errorText: { control: "text" },
    errorPrefix: { control: "text" },
    disabled: { control: "boolean" },
    autoComplete: { control: "select", options: ["off", "name", "email", "tel", "organization"] },
    id: { control: "text" },
  },
  args: {
    label: "Пошта",
    variant: "outlined",
    multiline: false,
    rows: 5,
    defaultValue: "",
    placeholder: "name@example.com",
    hint: "",
    error: false,
    errorText: "Перевірте адресу: у ній має бути @",
    errorPrefix: "Помилка:",
    disabled: false,
    autoComplete: "email",
    id: "email",
  },
  /* key: щоб поле перемальовувалось, коли значення змінюють у Controls. */
  render: (args) => <FormField key={String(args.defaultValue)} {...args} />,
} satisfies Meta<typeof FormField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
