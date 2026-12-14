"use client";

import { useEffect, useState, type ReactNode } from "react";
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
  /** Пошта: показується посиланням і копіюється кнопкою. */
  email: string;
  /** Адреса профілю LinkedIn, відкривається в новій вкладці. */
  linkedinHref: string;
  /** Текст кнопки копіювання. */
  copyLabel: string;
  /** Текст тієї ж кнопки одразу після копіювання. */
  copiedLabel: string;
  /** id заголовка, щоб секція могла на нього послатися. */
  titleId?: string;
  /** Головна дія картки, наприклад кнопка, що відкриває форму заявки. */
  children?: ReactNode;
};

/** Темна картка із запрошенням написати: заголовок, пошта, LinkedIn і копіювання пошти. */
export function ContactCard({
  label,
  title,
  titleAccent,
  text,
  email,
  linkedinHref,
  copyLabel,
  copiedLabel,
  titleId,
  children,
}: ContactCardProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
    } catch {
      /* Браузер не дав доступу: пошта лишається на картці, її можна виділити. */
    }
  };

  return (
    /* data-theme перемикає токени всередині картки на темні в обох темах сайту. */
    <div data-theme="dark" className="flex flex-col gap-6 rounded-card bg-surface-contact p-6 font-sans md:p-8">
      <p className="font-mono text-label uppercase text-ink-muted">{label}</p>
      <h2 id={titleId} className="max-w-2xl text-display-sm text-ink md:text-display">
        {title} <span className="text-accent-text">{titleAccent}</span>
      </h2>
      <p className="text-lead text-ink-muted">{text}</p>
      {children}
      <div className="flex flex-wrap items-center gap-6 border-t border-line pt-6">
        <a href={`mailto:${email}`} className="text-title break-all text-ink hover:underline">
          {email}
        </a>
        <div className="flex flex-wrap items-center gap-3">
          <Button onClick={copyEmail}>
            {copied ? copiedLabel : copyLabel}
          </Button>
          <Button variant="secondary" href={linkedinHref} target="_blank" arrow>
            LinkedIn
          </Button>
          <span role="status" className="sr-only">
            {copied ? copiedLabel : ""}
          </span>
        </div>
      </div>
    </div>
  );
}
