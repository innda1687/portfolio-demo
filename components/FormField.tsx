import { useId, type InputHTMLAttributes } from "react";

const inputBase =
  "w-full scroll-mt-section px-4 font-sans text-lead placeholder:text-ink-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink";

/* outlined — рамка навколо; filled — заливка з лінією знизу, підпис усередині поля. */
const variantStates = {
  outlined: {
    default: "border border-ink-muted bg-surface text-ink hover:border-ink",
    error: "border border-danger bg-surface text-ink",
    disabled: "cursor-not-allowed border border-ink-muted bg-surface-muted text-ink-muted",
  },
  filled: {
    default: "peer rounded-t-card border-b border-ink-muted bg-canvas text-ink hover:border-ink",
    error: "peer rounded-t-card border-b border-danger bg-canvas text-ink",
    disabled: "peer cursor-not-allowed rounded-t-card border-b border-ink-muted bg-surface-muted text-ink-muted",
  },
};

/* Підпис усередині поля: великий, доки порожньо; малий угорі під час введення. */
const filledLabel =
  "pointer-events-none absolute top-2 left-4 text-caption text-ink-muted peer-placeholder-shown:top-4 peer-placeholder-shown:text-lead peer-focus:top-2 peer-focus:text-caption";

export type FormFieldProps = Omit<
  InputHTMLAttributes<HTMLInputElement | HTMLTextAreaElement>,
  "className" | "size"
> & {
  /** Підпис поля. */
  label: string;
  /** outlined — з рамкою й підписом зверху; filled — із заливкою й підписом усередині (`placeholder` не діє). */
  variant?: keyof typeof variantStates;
  /** Багаторядкове поле для довгого тексту (`textarea`). `type` тоді не діє. */
  multiline?: boolean;
  /** Висота багаторядкового поля в рядках. */
  rows?: number;
  /** Підказка під полем. Поки є помилка, замість неї показується текст помилки. */
  hint?: string;
  /** Показати стан помилки. Працює разом з `errorText`. */
  error?: boolean;
  /** Що не так і як виправити. */
  errorText?: string;
  /** Слово перед текстом помилки: на екрані його не видно, але скрінрідер читає. */
  errorPrefix?: string;
};

/** Поле форми з підписом і повідомленням про помилку: один рядок або багато. */
export function FormField({
  label,
  variant = "outlined",
  multiline = false,
  rows = 5,
  hint,
  error = false,
  errorText,
  errorPrefix = "Помилка:",
  disabled = false,
  type = "text",
  id,
  "aria-describedby": describedBy,
  placeholder,
  ...props
}: FormFieldProps) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const errorId = `${inputId}-error`;
  /* Без тексту помилку не показуємо: самого червоного кольору недостатньо. */
  const showError = !disabled && error && Boolean(errorText);
  const hintId = `${inputId}-hint`;
  const showHint = !showError && Boolean(hint);
  const filled = variant === "filled";
  const state = disabled ? "disabled" : showError ? "error" : "default";

  const controlProps = {
    ...props,
    id: inputId,
    disabled,
    /* Пробіл потрібен filled: за ним CSS бачить, що поле порожнє. */
    placeholder: filled ? " " : placeholder,
    "aria-invalid": showError || undefined,
    "aria-describedby": [describedBy, showHint && hintId, showError && errorId].filter(Boolean).join(" ") || undefined,
  };

  const stateClass = variantStates[variant][state];
  const control = multiline ? (
    <textarea
      {...controlProps}
      rows={rows}
      className={`${inputBase} block resize-y ${filled ? "pt-8 pb-3" : "rounded-card py-3"} ${stateClass}`}
    />
  ) : (
    <input
      {...controlProps}
      type={type}
      className={`${inputBase} ${filled ? "pt-6 pb-2" : "rounded-control py-3"} ${stateClass}`}
    />
  );

  return (
    <div className="flex w-full flex-col gap-2 font-sans">
      {filled ? (
        <div className="relative">
          {control}
          <label htmlFor={inputId} className={filledLabel}>
            {label}
          </label>
        </div>
      ) : (
        <>
          <label htmlFor={inputId} className="text-body text-ink">
            {label}
          </label>
          {control}
        </>
      )}
      {showHint && (
        <p id={hintId} className="text-caption text-ink-muted">
          {hint}
        </p>
      )}
      {showError && (
        <p id={errorId} className="flex items-start gap-2 text-caption text-danger">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" className="shrink-0">
            <circle cx="8" cy="8" r="6.75" stroke="currentColor" strokeWidth="1.5" />
            <path d="M8 4.75v4M8 11.25v.01" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
          <span>
            <span className="sr-only">{errorPrefix} </span>
            {errorText}
          </span>
        </p>
      )}
    </div>
  );
}
