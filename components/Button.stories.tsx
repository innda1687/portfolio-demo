import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Button } from "./Button";

const description = `
Кнопка для головних і другорядних дій: «Написати мені», «Дивитись роботи».

### Параметри

| Параметр | Значення | За замовчуванням |
| --- | --- | --- |
| \`children\` | текст кнопки | обовʼязковий |
| \`variant\` | \`primary\`, \`secondary\`, \`dark\`, \`link\` | \`primary\` |
| \`size\` | \`md\` (звичайна), \`lg\` (велика) | \`md\` |
| \`arrow\` | стрілка ↗ після тексту | \`false\` |
| \`disabled\` | вимкнена | \`false\` |
| \`disabledReason\` | пояснення під вимкненою кнопкою | немає |
| \`href\` | з ним кнопка стає посиланням | немає |
| \`target\` | \`_blank\`, \`_self\` | немає |
| \`fullWidth\` | кнопка на всю ширину контейнера | \`false\` |
| \`type\` | \`button\`, \`submit\`, \`reset\` | \`button\` |
| \`onClick\` | дія при натисканні | немає |

### Варіанти

- **primary** — заливка \`accent\`, текст \`on-accent\`.
- **dark** — темна заливка \`inverse\`, текст \`on-inverse\`. Головна дія в блоці про мене. У темній темі виглядає як primary.
- **link** — без заливки, колір \`link\`: посилання на Behance і LinkedIn.
- **secondary** — без заливки, світла межа \`neutral-line\`, текст \`ink\`.

### Стани

- **Default** — спокійний вигляд.
- **Hover** — primary переходить на \`accent-hover\`, secondary отримує фон \`surface-muted\`, dark трохи світлішає, link отримує легкий фон \`link\`.
- **Focus** — контур \`ink\` навколо кнопки при переході клавішею Tab.
- **Disabled** — приглушений вигляд, дія не спрацьовує. Кнопка лишається у фокусі (\`aria-disabled\`, не \`disabled\`), а пояснення під нею зчитується разом із нею (\`aria-describedby\`). Вимкнена кнопка з \`href\` нікуди не веде.

### Токени

\`accent\`, \`accent-hover\`, \`on-accent\`, \`inverse\`, \`on-inverse\`, \`link\`, \`neutral-line\`, \`ink\`, \`ink-muted\`, \`line\`, \`surface-muted\`, \`text-button\`, \`text-caption\`, \`rounded-control\`, відступи 2, 3, 4, 6, 8.

### Коли використовувати

- **Так:** дія або помітний перехід. У блоці — одна заповнена (primary або dark), решта secondary.
- **Ні:** посилання всередині тексту, пункти меню, перемикач мов, чипи.
- Вимикаючи кнопку, завжди пишіть \`disabledReason\`.
- \`fullWidth\` — для вузьких екранів, коли кнопка стоїть окремим рядком. Ширину задає контейнер.

### Як брати в код

\`\`\`tsx
import { Button } from "@/components/Button";

<Button href="https://www.linkedin.com/in/diana-luppu-190793200/" target="_blank" arrow>Написати мені</Button>
<Button variant="secondary" size="lg" href="https://www.behance.net/dianaluppu" target="_blank">Дивитись роботи</Button>
<Button disabled disabledReason="Спершу заповніть пошту" type="submit">Надіслати</Button>
\`\`\`
`;

const meta = {
  title: "Components/Button",
  component: Button,
  tags: ["autodocs"],
  parameters: {
    docs: { description: { component: description } },
    controls: { include: ["children", "variant", "size", "arrow", "fullWidth", "disabled", "disabledReason"] },
  },
  argTypes: {
    children: { control: "text" },
    variant: { control: "select", options: ["primary", "secondary", "dark", "link"] },
    size: { control: "select", options: ["md", "lg"] },
    arrow: { control: "boolean" },
    fullWidth: { control: "boolean" },
    disabled: { control: "boolean" },
    disabledReason: { control: "text" },
  },
  args: {
    children: "Написати мені",
    variant: "primary",
    size: "md",
    arrow: true,
    fullWidth: false,
    disabled: false,
    disabledReason: "Кнопка тимчасово недоступна",
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
