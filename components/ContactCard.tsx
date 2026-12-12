import { Button } from "./Button";

export type ContactCardProps = {
  /** Маленька мітка зверху. */
  label: string;
  /** Перша частина заголовка. */
  title: string;
  /** Друга частина заголовка, виділена кольором. */
  titleAccent: string;
  /** Пояснення, про що писати. */
  text: string;
  /** Пошта: показується текстом і відкривається кнопкою. */
  email: string;
  /** Текст кнопки. */
  buttonLabel: string;
  /** id заголовка, щоб секція могла на нього послатися. */
  titleId?: string;
};

/** Темна картка із запрошенням написати: заголовок, пошта й кнопка. */
export function ContactCard({ label, title, titleAccent, text, email, buttonLabel, titleId }: ContactCardProps) {
  return (
    /* data-theme перемикає токени всередині картки на темні в обох темах сайту. */
    <div data-theme="dark" className="flex flex-col gap-6 rounded-card border border-line bg-canvas p-8 font-sans">
      <p className="font-mono text-label uppercase text-ink-muted">{label}</p>
      <h2 id={titleId} className="max-w-2xl text-display-sm text-ink md:text-display">
        {title} <span className="text-accent-text">{titleAccent}</span>
      </h2>
      <p className="text-lead text-ink-muted">{text}</p>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <a href={`mailto:${email}`} className="text-title break-all text-ink hover:underline">
          {email}
        </a>
        <Button href={`mailto:${email}`} arrow>
          {buttonLabel}
        </Button>
      </div>
    </div>
  );
}
