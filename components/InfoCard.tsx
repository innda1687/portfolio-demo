import type { ReactNode } from "react";

const tones = {
  sage: "bg-surface-sage",
  sand: "bg-surface-sand",
};

export type InfoCardProps = {
  /** Колір фону. */
  tone?: keyof typeof tones;
  /** Маленька мітка над заголовком. */
  label: string;
  /** Зелена крапка біля мітки: стан «доступна зараз». */
  status?: boolean;
  /** Мітка сливового кольору (`link`) замість звичайного. Не діє разом із `status`. */
  accentLabel?: boolean;
  /** Великий заголовок. */
  title: ReactNode;
  /** Пояснення. */
  text: string;
  /** Кнопки чи посилання внизу картки. */
  children?: ReactNode;
};

/** Кольорова інформаційна картка: мітка, великий заголовок, пояснення. */
export function InfoCard({
  tone = "sage",
  label,
  status = false,
  accentLabel = false,
  title,
  text,
  children,
}: InfoCardProps) {
  return (
    <div className={`flex h-full flex-col items-start gap-4 rounded-card p-8 font-sans ${tones[tone]}`}>
      <p
        className={`inline-flex items-center gap-2 py-2 font-mono text-label leading-4 uppercase ${
          status ? "rounded-control bg-status px-3 text-success" : accentLabel ? "text-link" : "text-ink"
        }`}
      >
        {status && (
          <span aria-hidden="true" className="relative size-2 rounded-control bg-success-dot">
            {/* Хвиля навколо крапки; вимкнена, якщо людина просить менше руху. */}
            <span className="absolute inset-0 rounded-control bg-success-dot opacity-0 motion-safe:animate-status-pulse" />
          </span>
        )}
        {label}
      </p>
      <h2 className="mt-2 text-heading text-ink">{title}</h2>
      {/* Без кнопок текст притиснутий до низу: поле під ним таке саме, як з боків і зверху. */}
      <p className={`text-body text-ink-muted ${children ? "" : "mt-auto"}`}>{text}</p>
      {children && <div className="mt-auto flex flex-wrap gap-2">{children}</div>}
    </div>
  );
}
