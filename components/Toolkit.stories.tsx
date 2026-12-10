import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Toolkit } from "./Toolkit";

const description = `
Інструменти під головним блоком, поділені на групи: назва групи та чипи.

### Параметри

| Параметр | Значення | За замовчуванням |
| --- | --- | --- |
| \`groups\` | список \`{ label, tools }\` | обовʼязковий |

### Варіанти і стани

Один варіант. На широкому екрані всі групи в один рядок, на середньому кожна окремим рядком. Чипи не натискаються, тому станів не мають. На вузькому екрані назва групи стає над чипами, а чипи переносяться.

### Токени

\`line\`, \`surface-muted\`, \`ink\`, \`ink-muted\`, \`text-caption\`, \`text-label\`, \`rounded-card\`, \`rounded-control\`, відступи 2, 3 і 4.

### Коли використовувати

- **Так:** короткий перелік інструментів чи навичок.
- **Ні:** фільтри й будь-що клікабельне.

### Як брати в код

\`\`\`tsx
<Toolkit groups={[{ label: "Design Tools", tools: ["Figma", "Photoshop"] }]} />
\`\`\`
`;

const meta = {
  title: "Components/Toolkit",
  component: Toolkit,
  tags: ["autodocs"],
  parameters: {
    docs: { description: { component: description } },
    controls: { include: ["groups"] },
  },
  argTypes: { groups: { control: "object" } },
  args: {
    groups: [
      { label: "Design Tools", tools: ["Figma", "Photoshop", "Illustrator", "Adobe Creative Cloud"] },
      { label: "AI Tools", tools: ["Midjourney", "Claude", "Adobe Firefly", "Magnific AI"] },
    ],
  },
} satisfies Meta<typeof Toolkit>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
