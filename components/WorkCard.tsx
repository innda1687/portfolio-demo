import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { useId } from "react";

export type WorkCardProps = {
  /** Куди веде картка. Зовнішня адреса відкривається в новій вкладці. */
  href: string;
  /** Обкладинка: імпорт із теки `assets` або адреса файлу з `public` (так приходять кейси). */
  cover: StaticImageData | string;
  /** Опис обкладинки для читачів екрана. Порожній, якщо вона нічого не додає до назви. */
  coverAlt?: string;
  /** Назва роботи. */
  title: string;
  /** Короткий опис, одне-два речення. Без нього картка виглядає як у макеті. */
  description?: string;
  /** Мітка праворуч від назви. */
  actionLabel?: string;
};

/** Клікабельна картка роботи: обкладинка, назва з міткою, необовʼязковий опис. */
export function WorkCard({ href, cover, coverAlt = "", title, description, actionLabel = "View" }: WorkCardProps) {
  const titleId = useId();
  const descriptionId = useId();
  const external = href.startsWith("https://");

  return (
    /* Уся картка — одне посилання. Його назва для читачів екрана — лише заголовок. */
    <Link
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      aria-labelledby={titleId}
      aria-describedby={description ? descriptionId : undefined}
      className="group flex h-full flex-col gap-3 rounded-card font-sans focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-ink"
    >
      <Image
        src={cover}
        /* Картинки превʼю йдуть через закритий маршрут: оптимізатор не має до нього доступу. */
        unoptimized={typeof cover === "string" && cover.startsWith("/preview/")}
        /* Для адреси з public розмір невідомий: задаємо пропорцію обкладинки, решту робить object-cover. */
        {...(typeof cover === "string" && { width: 1182, height: 640 })}
        alt={coverAlt}
        sizes="(max-width: 767px) 100vw, 591px"
        className="aspect-cover h-auto w-full rounded-card object-cover"
      />
      <div className="flex flex-col gap-2">
        <div className="flex items-baseline justify-between gap-4">
          <h3 id={titleId} className="text-body text-ink group-hover:underline">
            {title}
          </h3>
          <span aria-hidden="true" className="font-mono text-label uppercase text-ink-muted group-hover:text-ink">
            {actionLabel}
          </span>
        </div>
        {description && (
          <p id={descriptionId} className="text-body text-ink-muted">
            {description}
          </p>
        )}
      </div>
    </Link>
  );
}
