import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { FloatingMenu } from "./FloatingMenu";
import { navigationItems } from "./Navigation";

const description = `
Плаваюча капсула з меню: зʼявляється вгорі екрана, коли шапка сторінки вже прокручена.

### Параметри

| Параметр | Значення | За замовчуванням |
| --- | --- | --- |
| \`visible\` | показана чи схована | обовʼязковий |
| \`name\` | імʼя, видно лише на вузькому екрані | обовʼязковий |
| \`items\` | пункти меню, як у \`Navigation\` | обовʼязковий |
| \`menuLabel\` | назва кнопки меню на вузькому екрані | обовʼязковий |
| \`action\` | кнопка: \`label\` і \`href\`, видно лише на широкому екрані | обовʼязковий |

### Варіанти і стани

Показана й схована. На широкому екрані пункти й кнопка, на вузькому імʼя та кнопка меню. Hover і focus мають пункти та кнопки.

### Токени

\`surface\`, \`line\`, \`ink\`, \`text-title\`, \`rounded-control\`, відступи 2, 3, 4 і 6.

### Коли використовувати

- **Так:** один раз на довгій сторінці, разом зі звичайною шапкою.
- **Ні:** замість шапки чи на короткій сторінці.

### Як брати в код

\`\`\`tsx
import { FloatingMenu } from "@/components/FloatingMenu";

<FloatingMenu visible name="…" items={items} menuLabel="Menu" action={{ label: "Email me", href: "mailto:…" }} />
\`\`\`
`;

const meta = {
  title: "Components/FloatingMenu",
  component: FloatingMenu,
  tags: ["autodocs"],
  parameters: {
    docs: { description: { component: description }, story: { inline: false, iframeHeight: 360 } },
  },
  argTypes: {
    visible: { control: "boolean" },
    name: { control: "text" },
    menuLabel: { control: "text" },
    items: { control: "object" },
    action: { control: "object" },
  },
  args: {
    visible: true,
    name: "Diana Luppu",
    items: navigationItems,
    menuLabel: "Menu",
    action: { label: "Email me", href: "mailto:name@example.com" },
  },
} satisfies Meta<typeof FloatingMenu>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
