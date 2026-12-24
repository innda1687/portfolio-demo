import { Button } from "./Button";

export type FooterProps = {
  /** Великий напис-прикраса. */
  wordmark: string;
  /** Коротке гасло, кожен рядок окремо. */
  tagline: string[];
  /** Рядок з авторськими правами. */
  copyright: string;
  /** Посилання на сторінки сайту й профілі. Зовнішні (https) відкриваються в новій вкладці. */
  links: { label: string; href: string }[];
};

/** Підвал сайту: великий напис, гасло, права й посилання. */
export function Footer({ wordmark, tagline, copyright, links }: FooterProps) {
  return (
    <footer className="flex flex-col gap-6 pt-section-sm font-sans">
      <div className="flex flex-wrap items-center justify-between gap-6">
        {/* SVG, щоб напис тягнувся разом із шириною сторінки. Це лише прикраса. */}
        <svg viewBox="0 0 660 230" aria-hidden="true" className="w-full fill-current text-surface-sand md:w-1/2">
          <text x="0" y="170" fontSize="230" fontWeight="500" letterSpacing="-10">
            {wordmark}
          </text>
        </svg>
        <p className="font-mono text-label uppercase text-ink-muted">
          {tagline.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </p>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
        <p className="text-caption text-ink-muted">{copyright}</p>
        <div className="flex flex-wrap gap-2">
          {links.map((link) => (
            <Button
              key={link.label}
              href={link.href}
              target={link.href.startsWith("https://") ? "_blank" : undefined}
              variant="link"
              arrow
            >
              {link.label}
            </Button>
          ))}
        </div>
      </div>
    </footer>
  );
}
