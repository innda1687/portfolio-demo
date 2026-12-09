import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { FormField } from "./FormField";

const description = `
Однорядкове текстове поле з підписом: імʼя, пошта, тема листа у формі звʼязку.

### Параметри

| Параметр | Значення | За замовчуванням |
| --- | --- | --- |
| \`label\` | підпис над полем | обовʼязковий |
| \`defaultValue\` | початкове значення | порожньо |
| \`value\`, \`onChange\` | керування значенням з коду | немає |
| \`placeholder\` | приклад заповнення | немає |
| \`error\` | стан помилки | \`false\` |
| \`errorText\` | текст помилки під полем | немає |
| \`disabled\` | вимкнене | \`false\` |
| \`type\` | \`text\`, \`email\`, \`tel\` тощо | \`text\` |

Також приймає звичайні атрибути поля: \`name\`, \`required\`, \`autoComplete\`.

### Варіанти і стани

Варіант один. Стани:

- **Default** — межа \`ink-muted\`.
- **Hover** — межа \`ink\`.
- **Focus** — контур \`ink\` навколо поля.
- **Заповнене** — значення кольором \`ink\`, приклад (\`placeholder\`) — \`ink-muted\`.
- **Помилка** — межа й текст \`danger\`, іконка поруч із текстом. Поле позначене \`aria-invalid\`, текст звʼязаний через \`aria-describedby\`. Показується лише разом з \`errorText\`.
- **Disabled** — фон \`surface-muted\`, текст \`ink-muted\`. Помилка в цьому стані прихована.

### Токени

\`ink\`, \`ink-muted\`, \`danger\`, \`surface\`, \`surface-muted\`, \`text-body\` (підпис), \`text-lead\` (значення), \`text-caption\` (помилка), \`rounded-control\`, відступи 2, 3, 4.

### Коли використовувати

- **Так:** короткий текст в один рядок.
- **Ні:** довге повідомлення (потрібне багаторядкове поле), вибір із варіантів.
- Не замінюйте підпис прикладом: \`placeholder\` зникає під час введення.

### Як брати в код

\`\`\`tsx
import { FormField } from "@/components/FormField";

<FormField label="Пошта" type="email" name="email" autoComplete="email" required />
<FormField label="Пошта" type="email" error errorText="Додайте @ в адресу" />
\`\`\`
`;

const meta = {
  title: "Components/FormField",
  component: FormField,
  tags: ["autodocs"],
  parameters: {
    docs: { description: { component: description } },
    controls: { include: ["label", "defaultValue", "placeholder", "error", "errorText", "disabled"] },
  },
  argTypes: {
    label: { control: "text" },
    defaultValue: { control: "text" },
    placeholder: { control: "text" },
    error: { control: "boolean" },
    errorText: { control: "text" },
    disabled: { control: "boolean" },
  },
  args: {
    label: "Пошта",
    defaultValue: "",
    placeholder: "name@example.com",
    error: false,
    errorText: "Перевірте адресу: у ній має бути @",
    disabled: false,
  },
  /* key: щоб поле перемальовувалось, коли значення змінюють у Controls. */
  render: (args) => <FormField key={String(args.defaultValue)} {...args} />,
} satisfies Meta<typeof FormField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
