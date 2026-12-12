import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { RecommendationCard } from "./RecommendationCard";

const description = `
Картка рекомендації для блоку відгуків: лапки, головна думка великим текстом, повніша цитата та автор унизу.

### Параметри

| Параметр | Значення | За замовчуванням |
| --- | --- | --- |
| \`tone\` | колір фону: \`sage\`, \`plain\`, \`sand\` | \`sage\` |
| \`highlight\` | головна думка відгуку | обовʼязковий |
| \`text\` | решта відгуку | обовʼязковий |
| \`name\` | імʼя автора | обовʼязковий |
| \`role\` | посада, компанія, країна | обовʼязковий |
| \`lang\` | мова цитати, якщо вона не збігається з мовою сторінки | немає |

### Варіанти і стани

Три кольори фону. Картка не клікабельна, тому станів hover, focus і disabled немає.

### Токени

\`surface-sage\`, \`surface\`, \`surface-sand\`, \`ink\`, \`ink-muted\`, \`link\` (лапки), \`text-heading\`, \`text-title\`, \`text-body\`, \`text-lead\`, \`text-caption\`, \`rounded-card\`, відступи 2, 4, 6 і 8.

### Коли використовувати

- **Так:** справжній відгук конкретної людини, яка погодилася на публікацію.
- **Ні:** власний опис чи факт про себе (для цього \`InfoCard\`).

### Як брати в код

\`\`\`tsx
import { RecommendationCard } from "@/components/RecommendationCard";

<RecommendationCard tone="sand" highlight="…" text="…" name="…" role="…" lang="en" />
\`\`\`
`;

const meta = {
  title: "Components/RecommendationCard",
  component: RecommendationCard,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: description } } },
  argTypes: {
    tone: { control: "select", options: ["sage", "plain", "sand"] },
    highlight: { control: "text" },
    text: { control: "text" },
    name: { control: "text" },
    role: { control: "text" },
    lang: { control: "text" },
  },
  /* Приклад, а не справжній відгук. */
  args: {
    tone: "sage",
    highlight: "Головна думка відгуку одним реченням.",
    text: "Кілька речень про спільну роботу: що саме робили разом і що вийшло.",
    name: "Імʼя автора",
    role: "Посада · Країна",
    lang: "uk",
  },
  /* Третина ширини, щоб картка виглядала як у списку. */
  decorators: [
    (Story) => (
      <div className="grid grid-cols-3 gap-4">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof RecommendationCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
