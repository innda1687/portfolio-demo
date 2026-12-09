export type ToolkitProps = {
  /** Мітка перед списком. */
  label: string;
  /** Назви інструментів. */
  tools: string[];
};

/** Рядок інструментів: мітка та чипи. Чипи не натискаються. */
export function Toolkit({ label, tools }: ToolkitProps) {
  return (
    <div className="flex flex-wrap items-center gap-4 rounded-card border border-line px-4 py-2 font-sans md:rounded-control">
      <p className="font-mono text-label uppercase text-ink-muted">{label}</p>
      <ul className="flex flex-wrap gap-2">
        {tools.map((tool) => (
          <li key={tool} className="rounded-control bg-surface-muted px-3 py-2 text-caption text-ink">
            {tool}
          </li>
        ))}
      </ul>
    </div>
  );
}
