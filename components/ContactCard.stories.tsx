import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Button } from "./Button";
import { ContactCard } from "./ContactCard";

const sampleAction = (
  <div>
    <Button variant="dark" size="lg">
      Замовити знайомчий дзвінок
    </Button>
  </div>
);

const description = `
Темна картка із запрошенням написати, без рамки. Темна і в світлій, і в темній темі.

### Параметри

| Параметр | Значення | За замовчуванням |
| --- | --- | --- |
| \`label\` | маленька мітка | обовʼязковий |
| \`title\`, \`titleAccent\` | дві частини заголовка | обовʼязкові |
| \`text\` | пояснення | обовʼязковий |
| \`email\` | пошта, відкривається поштовою програмою й копіюється кнопкою | обовʼязковий |
| \`linkedinHref\` | профіль LinkedIn, нова вкладка | обовʼязковий |
| \`copyLabel\`, \`copiedLabel\` | текст кнопки копіювання до і після | обовʼязкові |
| \`titleId\` | id заголовка для секції | немає |
| \`children\` | головна дія, наприклад кнопка форми заявки | немає |

### Варіанти і стани

Два варіанти: лише контакти або з головною кнопкою над ними. Hover: пошта підкреслюється, кнопки змінюють фон. Focus: контур при переході клавішею Tab.
Після копіювання кнопка на дві секунди показує \`copiedLabel\`, скрінрідер це озвучує.

### Токени

\`surface-contact\`, темні значення \`ink\`, \`ink-muted\`, \`line\`, \`accent-text\`, а також \`text-display\`, \`text-display-sm\`, \`text-title\`, \`text-lead\`, \`text-label\`, \`rounded-card\`, відступи 4, 6 і 8.

### Коли використовувати

- **Так:** один раз наприкінці сторінки.
- **Ні:** для звичайного тексту чи кількох карток поруч.

### Як брати в код

\`\`\`tsx
import { ContactCard } from "@/components/ContactCard";

<ContactCard label="…" title="…" titleAccent="…" text="…" email="name@example.com" linkedinHref="https://…" copyLabel="…" copiedLabel="…" />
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
    linkedinHref: { control: "text" },
    copyLabel: { control: "text" },
    copiedLabel: { control: "text" },
    children: { control: "radio", options: ["Без кнопки", "З кнопкою"], mapping: { "Без кнопки": undefined, "З кнопкою": sampleAction } },
  },
  args: {
    label: "04 / Контакти",
    title: "Маєте проєкт на думці?",
    titleAccent: "Поговорімо.",
    text: "Розкажіть про продукт, презентацію чи кампанію.",
    email: "name@example.com",
    linkedinHref: "https://www.linkedin.com/",
    copyLabel: "Копіювати",
    copiedLabel: "Скопійовано",
    children: "З кнопкою",
  },
} satisfies Meta<typeof ContactCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
