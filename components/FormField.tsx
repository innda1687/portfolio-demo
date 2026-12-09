import { useId, type InputHTMLAttributes } from "react";

const inputBase =
  "w-full rounded-control border px-4 py-3 font-sans text-lead placeholder:text-ink-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink";

const inputStates = {
  default: "border-ink-muted bg-surface text-ink hover:border-ink",
  error: "border-danger bg-surface text-ink",
  disabled: "cursor-not-allowed border-ink-muted bg-surface-muted text-ink-muted",
};

export type FormFieldProps = Omit<InputHTMLAttributes<HTMLInputElement>, "className" | "size"> & {
  /** Підпис над полем. */
  label: string;
  /** Показати стан помилки. Працює разом з `errorText`. */
  error?: boolean;
  /** Що не так і як виправити. */
  errorText?: string;
};

/** Текстове поле з підписом і повідомленням про помилку. */
export function FormField({
  label,
  error = false,
  errorText,
  disabled = false,
  type = "text",
  id,
  "aria-describedby": describedBy,
  ...props
}: FormFieldProps) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const errorId = `${inputId}-error`;
  /* Без тексту помилку не показуємо: самого червоного кольору недостатньо. */
  const showError = !disabled && error && Boolean(errorText);
  const state = disabled ? "disabled" : showError ? "error" : "default";

  return (
    <div className="flex w-full flex-col gap-2 font-sans">
      <label htmlFor={inputId} className="text-body text-ink">
        {label}
      </label>
      <input
        {...props}
        id={inputId}
        type={type}
        disabled={disabled}
        aria-invalid={showError || undefined}
        aria-describedby={[describedBy, showError && errorId].filter(Boolean).join(" ") || undefined}
        className={`${inputBase} ${inputStates[state]}`}
      />
      {showError && (
        <p id={errorId} className="flex items-start gap-2 text-caption text-danger">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" className="shrink-0">
            <circle cx="8" cy="8" r="6.75" stroke="currentColor" strokeWidth="1.5" />
            <path d="M8 4.75v4M8 11.25v.01" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
          {errorText}
        </p>
      )}
    </div>
  );
}
