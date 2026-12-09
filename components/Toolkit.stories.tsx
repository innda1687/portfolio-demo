import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Toolkit } from "./Toolkit";

const description = `
Рядок інструментів під головним блоком: мітка та чипи.

### Параметри

| Параметр | Значення | За замовчуванням |
| --- | --- | --- |
| \`label\` | мітка перед списком | обовʼязковий |
| \`tools\` | список назв | обовʼязковий |

### Варіанти і стани

Один варіант. Чипи не натискаються, тому станів не мають. На вузькому екрані переносяться в кілька рядків.

### Токени

\`line\`, \`surface-muted\`, \`ink\`, \`ink-muted\`, \`text-caption\`, \`text-label\`, \`rounded-card\`, \`rounded-control\`, відступи 2, 3 і 4.

### Коли використовувати

- **Так:** короткий перелік інструментів чи навичок.
- **Ні:** фільтри й будь-що клікабельне.

### Як брати в код

\`\`\`tsx
<Toolkit label="Toolkit" tools={["Figma", "Photoshop"]} />
\`\`\`
`;

const meta = {
  title: "Components/Toolkit",
  component: Toolkit,
  tags: ["autodocs"],
  parameters: {
    docs: { description: { component: description } },
    controls: { include: ["label", "tools"] },
  },
  argTypes: { label: { control: "text" }, tools: { control: "object" } },
  args: { label: "Toolkit", tools: ["Figma", "Photoshop", "Illustrator", "Adobe CC", "AI tools"] },
} satisfies Meta<typeof Toolkit>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
