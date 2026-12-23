import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { InfoCard } from "./InfoCard";

const description = `
Кольорова картка першого екрана: стан доступності, досвід.

### Параметри

| Параметр | Значення | За замовчуванням |
| --- | --- | --- |
| \`tone\` | \`sage\`, \`sand\` | \`sage\` |
| \`label\` | маленька мітка | обовʼязковий |
| \`status\` | зелена крапка біля мітки | \`false\` |
| \`accentLabel\` | мітка сливового кольору \`link\`; не діє разом із \`status\` | \`false\` |
| \`title\` | великий заголовок | обовʼязковий |
| \`text\` | пояснення | обовʼязковий |
| \`children\` | кнопки внизу картки | немає |

### Варіанти і стани

Два кольори фону, з крапкою стану або без. Крапка пульсує; якщо в системі ввімкнено «менше руху», стоїть нерухомо. Сама картка не натискається, тому станів hover і focus не має.

### Токени

\`surface-sage\`, \`surface-sand\`, \`status\`, \`animate-status-pulse\`, \`ink\`, \`ink-muted\`, \`link\`, \`success\`, \`success-dot\`, \`text-heading\`, \`text-body\`, \`text-label\`, \`rounded-card\`, \`rounded-control\`, відступи 2, 3, 4 і 8.

### Коли використовувати

- **Так:** короткий факт поруч із головним блоком.
- **Ні:** робота з обкладинкою (для неї є WorkCard).

### Як брати в код

\`\`\`tsx
<InfoCard tone="sand" label="Experience" title="7+ yrs" text="60+ case studies." />
\`\`\`
`;

const meta = {
  title: "Components/InfoCard",
  component: InfoCard,
  tags: ["autodocs"],
  parameters: {
    docs: { description: { component: description } },
    controls: { include: ["tone", "label", "status", "accentLabel", "title", "text"] },
  },
  argTypes: {
    tone: { control: "select", options: ["sage", "sand"] },
    label: { control: "text" },
    status: { control: "boolean" },
    accentLabel: { control: "boolean" },
    title: { control: "text" },
    text: { control: "text" },
  },
  args: {
    tone: "sage",
    label: "Available now",
    status: true,
    accentLabel: false,
    title: "Open to new projects",
    text: "Freelance projects or full-time, remote.",
  },
} satisfies Meta<typeof InfoCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
