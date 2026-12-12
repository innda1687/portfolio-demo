const tones = {
  sage: "bg-surface-sage",
  plain: "bg-surface",
  sand: "bg-surface-sand",
};

export type RecommendationCardProps = {
  /** Колір фону. */
  tone?: keyof typeof tones;
  /** Головна думка відгуку, великим текстом. */
  highlight: string;
  /** Решта відгуку. */
  text: string;
  /** Імʼя автора. */
  name: string;
  /** Посада, компанія й країна. */
  role: string;
  /** Мова цитати для читачів екрана, якщо вона відрізняється від мови сторінки. */
  lang?: string;
};

/** Картка рекомендації: головна думка, повніша цитата та автор. */
export function RecommendationCard({ tone = "sage", highlight, text, name, role, lang }: RecommendationCardProps) {
  return (
    <figure className={`flex h-full flex-col gap-6 rounded-card p-8 font-sans ${tones[tone]}`}>
      <blockquote lang={lang} className="flex flex-col gap-4">
        {/* Лапки лише прикраса: цитату позначає сам blockquote. */}
        <span aria-hidden="true" className="text-heading text-link">
          “
        </span>
        <p className="text-title text-ink">{highlight}</p>
        <p className="text-body text-ink-muted">{text}</p>
      </blockquote>
      {/* Автор притиснутий до низу, щоб у сусідніх картках стояв на одній лінії. */}
      <figcaption lang={lang} className="mt-auto flex flex-col gap-2">
        <span className="text-lead text-ink">{name}</span>
        <span className="text-caption text-ink-muted">{role}</span>
      </figcaption>
    </figure>
  );
}
