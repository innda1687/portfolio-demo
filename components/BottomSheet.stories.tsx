import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { BottomSheet } from "./BottomSheet";
import { FormField } from "./FormField";

const description = `
Кнопка й панель, що виїжджає знизу поверх сторінки. На сайті в ній форма заявки.

### Параметри

| Параметр | Значення | За замовчуванням |
| --- | --- | --- |
| \`triggerLabel\` | текст кнопки відкриття | обовʼязковий |
| \`title\` | заголовок панелі | обовʼязковий |
| \`closeLabel\` | підпис хрестика для скрінрідера | обовʼязковий |
| \`children\` | вміст праворуч, зазвичай форма | обовʼязковий |
| \`intro\` | вміст ліворуч під заголовком | немає |
| \`note\` | рядок поруч із кнопкою | немає |
| \`id\` | \`id\` панелі, щоб відкрити її ще й іншою кнопкою | немає |

### Варіанти і стани

Один варіант. Стани: закрита й відкрита (натисніть кнопку). Закривається хрестиком, клавішею Esc або кліком по затемненню; фокус повертається на кнопку. Введене у форму зберігається після закриття. На вузькому екрані стовпчики стають один під одним.

### Токени

\`surface\`, \`surface-muted\`, \`ink\`, \`canvas\` (затемнення в темній темі), \`rounded-card\`, \`rounded-control\`, \`text-display-sm\`, \`section-sm\`, відступи 3, 4, 6, 8.

### Коли використовувати

- **Так:** коротка дія, для якої не треба переходити на іншу сторінку.
- **Ні:** для тексту, який має бути видно одразу.

### Як брати в код

\`\`\`tsx
import { BottomSheet } from "@/components/BottomSheet";

<BottomSheet triggerLabel="…" title="…" closeLabel="Закрити">
  <form>…</form>
</BottomSheet>
\`\`\`
`;

const meta = {
  title: "Components/BottomSheet",
  component: BottomSheet,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: description } } },
  argTypes: {
    triggerLabel: { control: "text" },
    title: { control: "text" },
    closeLabel: { control: "text" },
    note: { control: "text" },
    intro: { control: "text" },
    id: { control: "text" },
    children: { control: false },
  },
  args: {
    triggerLabel: "Замовити знайомчий дзвінок",
    title: "Розкажіть, над чим працюєте",
    closeLabel: "Закрити",
    note: "Відкрита до нових проєктів",
    intro: "Напишіть кілька рядків, і я відповім поштою.",
    children: (
      <div className="flex flex-col gap-4">
        <FormField variant="filled" label="Імʼя" />
        <FormField variant="filled" label="Повідомлення" multiline />
      </div>
    ),
  },
} satisfies Meta<typeof BottomSheet>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
