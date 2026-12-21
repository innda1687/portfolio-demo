"use client";

import Link from "next/link";
import { useId, type MouseEvent, type ReactNode } from "react";

const base =
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-control border font-sans text-button transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink";

/* Робочий вигляд кожного варіанта разом з hover. Вимкнений вигляд спільний. */
const variants = {
  primary: "cursor-pointer border-accent bg-accent text-on-accent hover:border-accent-hover hover:bg-accent-hover",
  secondary: "cursor-pointer border-neutral-line text-ink hover:bg-surface-muted",
  dark: "cursor-pointer border-inverse bg-inverse text-on-inverse hover:opacity-90",
  link: "cursor-pointer border-link/25 text-link hover:bg-link/8",
};

const disabledStyle = "cursor-not-allowed border-line bg-surface-muted text-ink-muted";

const sizes = {
  md: "px-6 py-3",
  lg: "px-8 py-4",
};

export type ButtonProps = {
  /** Текст кнопки. */
  children: ReactNode;
  /** primary — на акценті, secondary — без заливки, dark — темна, link — посилання на профілі. */
  variant?: keyof typeof variants;
  /** md — звичайна, lg — велика. */
  size?: keyof typeof sizes;
  /** Стрілка ↗ після тексту. */
  arrow?: boolean;
  /** Вимкнена: не спрацьовує, але лишається доступною з клавіатури (`aria-disabled`). */
  disabled?: boolean;
  /** Пояснення під вимкненою кнопкою: чому вона недоступна. */
  disabledReason?: string;
  /** Якщо задано, кнопка стає посиланням. */
  href?: string;
  /** Для посилань: `_blank` відкриває в новій вкладці. */
  target?: "_blank" | "_self";
  /** На всю ширину контейнера. У вузькому контейнері кнопка не стискається до тексту. */
  fullWidth?: boolean;
  /** Тип кнопки у формі. */
  type?: "button" | "submit" | "reset";
  /** Дія при натисканні. Для вимкненої кнопки не викликається. */
  onClick?: (event: MouseEvent<HTMLElement>) => void;
};

/** Кнопка або посилання у вигляді кнопки. */
export function Button({
  children,
  variant = "primary",
  size = "md",
  arrow = false,
  disabled = false,
  disabledReason,
  href,
  target,
  fullWidth = false,
  type = "button",
  onClick,
}: ButtonProps) {
  const reasonId = useId();
  const showReason = disabled && Boolean(disabledReason);
  const className = `${base} ${sizes[size]} ${disabled ? disabledStyle : variants[variant]}${fullWidth ? " w-full" : ""}`;

  const content = (
    <>
      {children}
      {arrow && (
        <svg width="15" height="15" viewBox="0 0 15 15" fill="none" aria-hidden="true">
          <path
            d="M4.375 10.625L10.625 4.375M10.625 10V4.375H5"
            stroke="currentColor"
            strokeWidth="1.25"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}
    </>
  );

  /* Обгортка є завжди: інакше при вимкненні кнопка створюється заново й губить фокус. */
  return (
    <span className={fullWidth ? "flex w-full flex-col items-start gap-2" : "inline-flex flex-col items-start gap-2"}>
      {href && !disabled ? (
        <Link
          href={href}
          target={target}
          rel={target === "_blank" ? "noopener noreferrer" : undefined}
          className={className}
          onClick={onClick}
        >
          {content}
        </Link>
      ) : (
        <button
          type={type}
          aria-disabled={disabled || undefined}
          aria-describedby={showReason ? reasonId : undefined}
          className={className}
          onClick={(event) => {
            /* preventDefault також не дає вимкненій кнопці відправити форму. */
            if (disabled) event.preventDefault();
            else onClick?.(event);
          }}
        >
          {content}
        </button>
      )}
      {showReason && (
        <span id={reasonId} className="font-sans text-caption text-ink-muted">
          {disabledReason}
        </span>
      )}
    </span>
  );
}
