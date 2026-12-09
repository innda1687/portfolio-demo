export const languages = [
  { value: "en", label: "EN" },
  { value: "dk", label: "DK" },
  { value: "ua", label: "UA" },
] as const;

export type Language = (typeof languages)[number]["value"];

export type LanguageSwitcherProps = {
  /** Обрана мова. */
  value: Language;
  /** Викликається, коли обрано іншу мову. */
  onChange?: (value: Language) => void;
  /** Назва групи для читачів екрана. */
  label?: string;
};

/** Перемикач мови сайту: EN, DK, UA. */
export function LanguageSwitcher({ value, onChange, label = "Language" }: LanguageSwitcherProps) {
  return (
    <div role="group" aria-label={label} className="inline-flex h-7.5 w-30 rounded-control border border-neutral-line">
      {languages.map((language) => {
        const active = language.value === value;
        return (
          <button
            key={language.value}
            type="button"
            aria-pressed={active}
            onClick={() => onChange?.(language.value)}
            className={`h-7 flex-1 cursor-pointer rounded-control font-mono font-medium text-label uppercase transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${
              active ? "bg-neutral-strong text-on-neutral-strong" : "text-neutral-text hover:bg-surface-muted hover:text-ink"
            }`}
          >
            {language.label}
          </button>
        );
      })}
    </div>
  );
}
