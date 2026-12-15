import type { ReactNode } from "react";

export type ContactCardProps = {
  /** Маленька мітка зверху. */
  label: string;
  /** Перша частина заголовка. */
  title: string;
  /** Друга частина заголовка, виділена кольором. */
  titleAccent: string;
  /** Пояснення, про що писати. */
  text: string;
  /** id заголовка, щоб секція могла на нього послатися. */
  titleId?: string;
  /** Головна дія картки, наприклад кнопка, що відкриває форму заявки. */
  children?: ReactNode;
};

/** Темна картка із запрошенням написати: мітка, заголовок, пояснення і головна дія. */
export function ContactCard({ label, title, titleAccent, text, titleId, children }: ContactCardProps) {
  return (
    /* data-theme перемикає токени всередині картки на темні в обох темах сайту. */
    <div data-theme="dark" className="flex flex-col gap-6 rounded-card bg-surface-contact p-6 font-sans md:p-8">
      <p className="font-mono text-label uppercase text-ink-muted">{label}</p>
      <h2 id={titleId} className="max-w-2xl text-display-sm text-ink md:text-display">
        {title} <span className="text-accent-text">{titleAccent}</span>
      </h2>
      <p className="text-lead text-ink-muted">{text}</p>
      {children}
    </div>
  );
}
