import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import legore from "@/assets/legore.png";
import moli from "@/assets/moli.png";
import rainbowsoffers from "@/assets/rainbowsoffers.png";
import smartgravity from "@/assets/smartgravity.png";
import { WorkCard } from "./WorkCard";

const description = `
Картка роботи для списку кейсів і головної сторінки: обкладинка, під нею назва з міткою «View» та, за потреби, короткий опис.

### Параметри

| Параметр | Значення | За замовчуванням |
| --- | --- | --- |
| \`href\` | куди веде картка; зовнішня адреса відкривається в новій вкладці | обовʼязковий |
| \`cover\` | імпортована картинка з \`assets\` | обовʼязковий |
| \`coverAlt\` | опис обкладинки для читачів екрана | порожньо |
| \`title\` | назва роботи | обовʼязковий |
| \`description\` | одне-два речення | немає |
| \`actionLabel\` | мітка праворуч від назви | \`View\` |

### Варіанти і стани

Варіанти: з описом і без. Стани:

- **Default** — без фону й рамки, заокруглена лише обкладинка.
- **Hover** — назва підкреслюється, мітка стає \`ink\`.
- **Focus** — контур \`ink\` навколо всієї картки при переході клавішею Tab.

Картка завжди клікабельна, стану disabled немає.

### Токени

\`ink\`, \`ink-muted\`, \`text-body\`, \`text-label\`, \`rounded-card\`, \`aspect-cover\`, відступи 2, 3 і 4.

### Коли використовувати

- **Так:** робота, яку можна відкрити: поки що на Behance.
- **Ні:** текстовий блок без переходу; категорія без обкладинки.
- Не кладіть усередину інші кнопки чи посилання: вся картка вже є посиланням.

### Як брати в код

\`\`\`tsx
import cover from "@/assets/smartgravity.png";
import { WorkCard } from "@/components/WorkCard";

<WorkCard href="https://www.behance.net/dianaluppu" cover={cover} title="SmartGravity · Logo design" />
\`\`\`
`;

const meta = {
  title: "Components/WorkCard",
  component: WorkCard,
  tags: ["autodocs"],
  parameters: {
    docs: { description: { component: description } },
    controls: { include: ["cover", "title", "description", "actionLabel", "coverAlt", "href"] },
  },
  argTypes: {
    cover: {
      control: "select",
      options: ["smartgravity", "moli", "legore", "rainbowsoffers"],
      mapping: { smartgravity, moli, legore, rainbowsoffers },
    },
    title: { control: "text" },
    description: { control: "text" },
    actionLabel: { control: "text" },
    coverAlt: { control: "text" },
    href: { control: "text" },
  },
  args: {
    cover: smartgravity,
    href: "https://www.behance.net/dianaluppu",
    coverAlt: "",
    title: "SmartGravity · Logo design",
    description: "",
    actionLabel: "View",
  },
  /* Половина ширини, щоб картка виглядала як у списку. */
  decorators: [
    (Story) => (
      <div className="grid grid-cols-2 gap-4">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof WorkCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
