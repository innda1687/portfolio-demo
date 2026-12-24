import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Footer } from "./Footer";

const description = `
Підвал сайту: великий напис-прикраса, гасло, рядок з правами й посилання на сторінки та профілі.

### Параметри

| Параметр | Значення | За замовчуванням |
| --- | --- | --- |
| \`wordmark\` | великий напис | обовʼязковий |
| \`tagline\` | гасло списком рядків | обовʼязковий |
| \`copyright\` | рядок з правами | обовʼязковий |
| \`links\` | посилання: \`label\` і \`href\`, зовнішні (\`https\`) відкриваються в новій вкладці, внутрішні (\`/about\`) у тій самій | обовʼязковий |

### Варіанти і стани

Один варіант. Стани hover і focus мають лише посилання.

### Токени

\`surface-sand\` (напис), \`ink-muted\`, \`line\`, \`text-label\`, \`text-caption\`, \`spacing-section-sm\`, відступи 2, 4 і 6.

### Коли використовувати

- **Так:** один раз унизу кожної сторінки.
- **Ні:** усередині картки чи секції.

### Як брати в код

\`\`\`tsx
import { Footer } from "@/components/Footer";

<Footer wordmark="Luppu" tagline={["…"]} copyright="© 2026 …" links={[{ label: "Behance", href: "https://…" }]} />
\`\`\`
`;

const meta = {
  title: "Components/Footer",
  component: Footer,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: description } } },
  argTypes: {
    wordmark: { control: "text" },
    tagline: { control: "object" },
    copyright: { control: "text" },
    links: { control: "object" },
  },
  args: {
    wordmark: "Luppu",
    tagline: ["Clear ideas.", "Considered design."],
    copyright: "© 2026 Diana Luppu",
    links: [
      { label: "About", href: "/about" },
      { label: "Contact", href: "/contact" },
      { label: "Behance", href: "https://www.behance.net/dianaluppu" },
      { label: "LinkedIn", href: "https://www.linkedin.com/in/diana-luppu-190793200/" },
    ],
  },
} satisfies Meta<typeof Footer>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
