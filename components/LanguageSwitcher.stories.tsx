import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { useState } from "react";
import { LanguageSwitcher, type LanguageSwitcherProps } from "./LanguageSwitcher";

const description = `
Перемикач мови сайту в шапці.

### Параметри

| Параметр | Значення | За замовчуванням |
| --- | --- | --- |
| \`value\` | \`en\`, \`dk\`, \`ua\` | обовʼязковий |
| \`onChange\` | дія при виборі мови | немає |
| \`label\` | назва групи для читачів екрана | \`Language\` |

### Варіанти і стани

- **Default** — текст \`neutral-text\`, рамка \`neutral-line\`.
- **Hover** — текст \`ink\`, фон \`surface-muted\`.
- **Focus** — контур \`ink\` при переході клавішею Tab.
- **Active** — фон \`neutral-strong\`, текст \`on-neutral-strong\`, позначений \`aria-pressed\`.

### Токени

\`neutral-line\`, \`neutral-text\`, \`neutral-strong\`, \`on-neutral-strong\`, \`ink\`, \`surface-muted\`, \`text-label\`, \`rounded-control\`.

### Коли використовувати

- **Так:** вибір мови, один на сторінку.
- **Ні:** фільтри чи вкладки.

### Як брати в код

\`\`\`tsx
const [language, setLanguage] = useState<Language>("en");

<LanguageSwitcher value={language} onChange={setLanguage} />
\`\`\`
`;

/* Тримає вибір, щоб мову можна було перемикати й кліком, і з Controls. */
function Demo({ value, ...props }: LanguageSwitcherProps) {
  const [current, setCurrent] = useState(value);
  return <LanguageSwitcher {...props} value={current} onChange={setCurrent} />;
}

const meta = {
  title: "Components/LanguageSwitcher",
  component: LanguageSwitcher,
  tags: ["autodocs"],
  parameters: {
    docs: { description: { component: description } },
    controls: { include: ["value"] },
  },
  argTypes: { value: { control: "select", options: ["en", "dk", "ua"] } },
  args: { value: "en" },
  render: (args) => <Demo key={args.value} {...args} />,
} satisfies Meta<typeof LanguageSwitcher>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
