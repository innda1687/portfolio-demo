"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";

export type NavigationItem = {
  /** Текст пункту. */
  label: string;
  /** Куди веде пункт. */
  href: string;
};

/* Пункти з макета: розділи першого екрана. */
export const navigationItems: NavigationItem[] = [
  { label: "Work", href: "#work" },
  { label: "Reviews", href: "#reviews" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

const focus = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink";

const itemBase = `block rounded-control px-3 py-2 text-lead whitespace-nowrap transition-colors hover:bg-surface-sage hover:text-ink max-lg:py-3 max-md:text-title ${focus}`;

export type NavigationProps = {
  /** Пункти меню. За замовчуванням розділи з макета. */
  items?: NavigationItem[];
  /** `href` активного пункту. Без нього жоден пункт не виділений. */
  activeHref?: string;
  /** Назва кнопки, у яку згортається меню на вузькому екрані. */
  menuLabel?: string;
  /** Перемикачі (мови, тема), які на телефоні лежать у відкритому меню під пунктами. Від ширини md їх тут немає. */
  compactControls?: ReactNode;
};

/** Меню сайту: рядок пунктів, а на вузькому екрані кнопка з меню поверх сторінки. */
export function Navigation({ items = navigationItems, activeHref, menuLabel = "Menu", compactControls }: NavigationProps) {
  const [open, setOpen] = useState(false);
  const listId = useId();
  const rootRef = useRef<HTMLElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setOpen(false);
      buttonRef.current?.focus();
    }
    function onPointerDown(event: PointerEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    }

    /* На телефоні меню займає весь екран: сторінка під ним не прокручується. */
    const phone = window.matchMedia("(max-width: 47.99rem)").matches;
    const html = document.documentElement;
    const previousOverflow = html.style.overflow;
    if (phone) html.style.overflow = "hidden";

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
      html.style.overflow = previousOverflow;
    };
  }, [open]);

  return (
    <nav
      ref={rootRef}
      aria-label="Main"
      className="relative inline-block font-sans"
      /* Фокус пішов за межі меню клавішею Tab — меню закривається. */
      onBlur={(event) => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => setOpen((value) => !value)}
        className={`inline-flex cursor-pointer relative z-40 items-center gap-2 rounded-control border border-neutral-line px-6 py-3 text-button text-ink transition-colors hover:bg-surface-muted lg:hidden ${focus}`}
      >
        {menuLabel}
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path
            d={open ? "M4 4L12 12M12 4L4 12" : "M2 5H14M2 11H14"}
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      </button>

      {/* На планшеті список лежить поверх сторінки (absolute) і не зсуває її, на телефоні займає весь екран (fixed). */}
      <ul
        id={listId}
        className={`lg:flex lg:items-center lg:gap-2 max-lg:absolute max-lg:top-full max-lg:right-0 max-lg:z-10 max-lg:mt-2 max-lg:w-max max-lg:flex-col max-lg:gap-2 max-lg:rounded-card max-lg:border max-lg:border-line max-lg:bg-surface max-lg:p-3 max-md:fixed max-md:inset-0 max-md:z-30 max-md:mt-0 max-md:w-auto max-md:rounded-none max-md:border-0 max-md:px-6 max-md:pt-24 max-md:pb-8 ${
          open ? "max-lg:flex" : "max-lg:hidden"
        }`}
      >
        {items.map((item) => {
          const active = item.href === activeHref;
          return (
            <li key={item.label}>
              <Link
                href={item.href}
                /* Для розділу на тій самій сторінці — location, для окремої сторінки — page. */
                aria-current={active ? (item.href.startsWith("#") ? "location" : "page") : undefined}
                className={`${itemBase} ${active ? "text-ink underline underline-offset-8" : "text-ink-muted"}`}
                target={item.href.startsWith("https://") ? "_blank" : undefined}
                rel={item.href.startsWith("https://") ? "noopener noreferrer" : undefined}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
        {compactControls ? (
          <li className="mt-auto flex items-center gap-3 border-t border-line px-3 pt-6 md:hidden">{compactControls}</li>
        ) : null}
      </ul>
    </nav>
  );
}
