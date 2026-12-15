import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { Navigation } from "./Navigation";
import { ThemeToggle } from "./ThemeToggle";

const sampleControls = (
  <>
    <LanguageSwitcher value="en" />
    <ThemeToggle />
  </>
);

const description = `
Меню сайту з розділами першого екрана: Work, Reviews, About, Contact. На вузькому екрані згортається в кнопку.

### Параметри

| Параметр | Значення | За замовчуванням |
| --- | --- | --- |
| \`items\` | список \`{ label, href }\`; зовнішні адреси відкриваються в новій вкладці | Work, Reviews, About, Contact |
| \`activeHref\` | \`href\` активного пункту | немає |
| \`menuLabel\` | назва кнопки на вузькому екрані | \`Menu\` |
| \`compactControls\` | перемикачі (мови, тема): на телефоні лежать у відкритому меню під пунктами, від ширини \`md\` їх тут немає | немає |

### Варіанти і стани

Варіанти залежать від ширини екрана:

- **Широкий** — пункти в один рядок.
- **Планшет** — кнопка з меню зі сірою межею; відкрите меню лежить поверх сторінки й не зсуває її.
- **Телефон** — кнопка з меню зі сірою межею; відкрите меню займає весь екран, сторінка під ним не прокручується. Пункти великим текстом, а внизу, за лінією, перемикачі мови й теми. Закривається клавішею Escape, вибором пункту, натисканням поза меню або коли фокус пішов далі.

Стани пункту:

- **Default** — текст \`ink-muted\`.
- **Hover** — текст \`ink\`, шавлієва заливка \`surface-sage\` навколо пункту.
- **Focus** — контур \`ink\` навколо пункту при переході клавішею Tab.
- **Active** — текст \`ink\` з підкресленням, для читачів екрана позначений \`aria-current\`.

### Токени

\`ink\`, \`ink-muted\`, \`line\`, \`neutral-line\`, \`surface\`, \`surface-muted\`, \`surface-sage\`, \`text-lead\`, \`text-button\`, \`rounded-control\`, \`rounded-card\`, відступи 2 і 3.

### Коли використовувати

- **Так:** головне меню у шапці сайту, одне на сторінку.
- **Ні:** перемикач мов, посилання на Behance і LinkedIn, дії (для них є кнопка).

### Як брати в код

\`\`\`tsx
import { Navigation } from "@/components/Navigation";

<Navigation activeHref="#work" />
\`\`\`
`;

const meta = {
  title: "Components/Navigation",
  component: Navigation,
  tags: ["autodocs"],
  parameters: {
    docs: { description: { component: description } },
    controls: { include: ["activeHref"] },
  },
  argTypes: {
    activeHref: {
      control: "select",
      options: ["none", "Work", "Reviews", "About", "Contact"],
      mapping: { none: "", Work: "#work", Reviews: "#reviews", About: "#about", Contact: "#contact" },
    },
  },
  /* Значення — назва пункту зі списку: mapping перетворює її на href. */
  args: { activeHref: "Work", compactControls: sampleControls },
  /* Меню праворуч, під ним текст: видно, що відкрите меню лягає поверх нього. */
  decorators: [
    (Story) => (
      <div className="flex flex-col gap-4">
        <div className="flex justify-end">
          <Story />
        </div>
        <p className="text-body text-ink-muted">
          Вміст сторінки під меню. На вузькому екрані відкрийте меню: цей текст не має зсунутися.
        </p>
        <div className="aspect-cover rounded-card bg-surface-sage" />
      </div>
    ),
  ],
} satisfies Meta<typeof Navigation>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
