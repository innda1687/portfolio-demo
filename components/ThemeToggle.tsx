"use client";

import { useSyncExternalStore } from "react";

/* Тема живе в атрибуті data-theme на <html>: його читають токени з @theme. */
function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}

const isDarkTheme = () => document.documentElement.dataset.theme === "dark";

export type ThemeToggleProps = {
  /** Назва кнопки для читачів екрана, коли тема світла. */
  toDarkLabel?: string;
  /** Назва кнопки для читачів екрана, коли тема темна. */
  toLightLabel?: string;
};

/** Кнопка перемикання світлої та темної теми. Вибір запамʼятовується в браузері. */
export function ThemeToggle({
  toDarkLabel = "Switch to dark theme",
  toLightLabel = "Switch to light theme",
}: ThemeToggleProps) {
  const dark = useSyncExternalStore(subscribe, isDarkTheme, () => false);

  function toggle() {
    const theme = dark ? "light" : "dark";
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem("theme", theme);
    } catch {
      /* Сховище недоступне: тема діє до перезавантаження. */
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={dark ? toLightLabel : toDarkLabel}
      className="inline-flex cursor-pointer items-center justify-center size-9.5 rounded-control border border-neutral-line text-ink transition-colors hover:bg-surface-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
    >
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        {dark ? (
          <>
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
          </>
        ) : (
          <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
        )}
      </svg>
    </button>
  );
}
