import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { CareerList } from "./CareerList";

const description = `
Біла картка з досвідом роботи для блоку «Про мене»: роки ліворуч, посада, компанія й опис праворуч.

### Параметри

| Параметр | Значення | За замовчуванням |
| --- | --- | --- |
| \`jobs\` | список місць роботи: \`period\`, \`title\`, \`place\`, \`text\` | обовʼязковий |

### Варіанти і стани

Один варіант. На вузькому екрані роки стоять над посадою. Картка не клікабельна.

### Токени

\`surface\`, \`ink\`, \`ink-muted\`, \`link\` (роки), \`text-title\`, \`text-body\`, \`text-label\`, \`rounded-card\`, відступи 2, 4 і 8.

### Коли використовувати

- **Так:** послідовність місць роботи чи навчання з роками.
- **Ні:** один окремий факт (для цього \`InfoCard\`).

### Як брати в код

\`\`\`tsx
import { CareerList } from "@/components/CareerList";

<CareerList jobs={[{ period: "2021 — 2026", title: "…", place: "…", text: "…" }]} />
\`\`\`
`;

const meta = {
  title: "Components/CareerList",
  component: CareerList,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: description } } },
  argTypes: { jobs: { control: "object" } },
  /* Приклад, а не справжній досвід. */
  args: {
    jobs: [
      { period: "2024 — 2026", title: "Посада", place: "Компанія, країна", text: "Що саме робили на цій роботі." },
      { period: "2022 — 2024", title: "Попередня посада", place: "Компанія, країна", text: "Одне-два речення." },
    ],
  },
} satisfies Meta<typeof CareerList>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
