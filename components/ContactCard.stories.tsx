import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { ContactCard } from "./ContactCard";

const description = `
Темна картка із запрошенням написати. Темна і в світлій, і в темній темі.

### Параметри

| Параметр | Значення | За замовчуванням |
| --- | --- | --- |
| \`label\` | маленька мітка | обовʼязковий |
| \`title\`, \`titleAccent\` | дві частини заголовка | обовʼязкові |
| \`text\` | пояснення | обовʼязковий |
| \`email\` | пошта, відкривається поштовою програмою | обовʼязковий |
| \`buttonLabel\` | текст кнопки | обовʼязковий |
| \`titleId\` | id заголовка для секції | немає |

### Варіанти і стани

Один варіант. Hover: пошта підкреслюється, кнопка темнішає. Focus: контур при переході клавішею Tab.

### Токени

Темні значення \`canvas\`, \`ink\`, \`ink-muted\`, \`line\`, \`accent-text\`, а також \`text-display\`, \`text-display-sm\`, \`text-title\`, \`text-lead\`, \`text-label\`, \`rounded-card\`, відступи 4, 6 і 8.

### Коли використовувати

- **Так:** один раз наприкінці сторінки.
- **Ні:** для звичайного тексту чи кількох карток поруч.

### Як брати в код

\`\`\`tsx
import { ContactCard } from "@/components/ContactCard";

<ContactCard label="…" title="…" titleAccent="…" text="…" email="name@example.com" buttonLabel="…" />
\`\`\`
`;

const meta = {
  title: "Components/ContactCard",
  component: ContactCard,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: description } } },
  argTypes: {
    label: { control: "text" },
    title: { control: "text" },
    titleAccent: { control: "text" },
    text: { control: "text" },
    email: { control: "text" },
    buttonLabel: { control: "text" },
  },
  args: {
    label: "04 / Контакти",
    title: "Маєте проєкт на думці?",
    titleAccent: "Поговорімо.",
    text: "Розкажіть про продукт, презентацію чи кампанію.",
    email: "name@example.com",
    buttonLabel: "Написати мені",
  },
} satisfies Meta<typeof ContactCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
