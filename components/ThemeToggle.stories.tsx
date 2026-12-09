import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { ThemeToggle } from "./ThemeToggle";

const description = `
Кнопка перемикання світлої та темної теми.

### Параметри

| Параметр | Значення | За замовчуванням |
| --- | --- | --- |
| \`toDarkLabel\` | назва кнопки в світлій темі | \`Switch to dark theme\` |
| \`toLightLabel\` | назва кнопки в темній темі | \`Switch to light theme\` |

### Варіанти і стани

- **Світла тема** — значок місяця. **Темна** — значок сонця.
- **Hover** — фон \`surface-muted\`.
- **Focus** — контур \`ink\` при переході клавішею Tab.

Кнопка ставить \`data-theme\` на \`<html>\` і запамʼятовує вибір у браузері.

### Токени

\`ink\`, \`neutral-line\`, \`surface-muted\`, \`rounded-control\`.

### Коли використовувати

- **Так:** у шапці сайту, одна на сторінку.
- **Ні:** вмикання й вимикання інших налаштувань.

### Як брати в код

\`\`\`tsx
<ThemeToggle />
\`\`\`
`;

const meta = {
  title: "Components/ThemeToggle",
  component: ThemeToggle,
  tags: ["autodocs"],
  parameters: {
    docs: { description: { component: description } },
    controls: { include: ["toDarkLabel", "toLightLabel"] },
  },
  argTypes: { toDarkLabel: { control: "text" }, toLightLabel: { control: "text" } },
  args: { toDarkLabel: "Увімкнути темну тему", toLightLabel: "Увімкнути світлу тему" },
} satisfies Meta<typeof ThemeToggle>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
