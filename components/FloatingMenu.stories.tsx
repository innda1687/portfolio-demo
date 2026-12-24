import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Button } from "./Button";
import { FloatingMenu } from "./FloatingMenu";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { navigationItems } from "./Navigation";
import { ThemeToggle } from "./ThemeToggle";

const sampleControls = (
  <>
    <LanguageSwitcher value="en" />
    <ThemeToggle />
    <Button href="mailto:name@example.com" arrow>
      Email me
    </Button>
  </>
);

const description = `
Плаваюча капсула з меню: зʼявляється вгорі екрана, коли шапка сторінки вже прокручена.

### Параметри

| Параметр | Значення | За замовчуванням |
| --- | --- | --- |
| \`visible\` | показана чи схована | обовʼязковий |
| \`name\` | імʼя, веде на початок сторінки | обовʼязковий |
| \`items\` | пункти меню, як у \`Navigation\` | обовʼязковий |
| \`activeHref\` | \`href\` поточної сторінки, пункт підкреслений | немає |
| \`menuLabel\` | назва кнопки меню на вузькому екрані | обовʼязковий |
| \`controls\` | те саме, що праворуч у шапці: мови, тема, кнопка; на телефоні сховане | обовʼязковий |
| \`compactControls\` | мови й тема, які на телефоні лежать у відкритому меню | немає |

### Варіанти і стани

Показана й схована. Вигляд як у шапки сторінки: імʼя, пункти, перемикачі й кнопка; на телефоні лише імʼя та кнопка меню зі сірою межею, а мови й тема лежать усередині відкритого меню. Hover і focus мають пункти та кнопки.

### Токени

\`surface\`, \`ink\`, \`text-title\`, \`rounded-card\`, \`rounded-control\`, ширина \`max-w-content\`, відступи 2, 3, 4 і 6.

### Коли використовувати

- **Так:** один раз на довгій сторінці, разом зі звичайною шапкою.
- **Ні:** замість шапки чи на короткій сторінці.

### Як брати в код

\`\`\`tsx
import { FloatingMenu } from "@/components/FloatingMenu";

<FloatingMenu visible name="…" items={items} menuLabel="Menu" controls={<ThemeToggle />} />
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
    activeHref: { control: "select", options: [undefined, "#work", "#reviews", "#about", "#contact"] },
    items: { control: "object" },
    controls: { control: false },
    compactControls: { control: false },
  },
  args: {
    visible: true,
    name: "Diana Luppu",
    items: navigationItems,
    menuLabel: "Menu",
    controls: sampleControls,
    compactControls: (
      <>
        <LanguageSwitcher value="en" />
        <ThemeToggle />
      </>
    ),
  },
} satisfies Meta<typeof FloatingMenu>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
