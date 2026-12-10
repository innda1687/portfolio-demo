export type ToolkitGroup = {
  /** Назва групи. */
  label: string;
  /** Назви інструментів. */
  tools: string[];
};

export type ToolkitProps = {
  /** Групи інструментів. */
  groups: ToolkitGroup[];
};

/** Інструменти по групах: назва групи та чипи. На широкому екрані в один рядок. Чипи не натискаються. */
export function Toolkit({ groups }: ToolkitProps) {
  return (
    <div className="flex flex-col gap-3 rounded-card border border-line px-4 py-3 font-sans lg:flex-row lg:flex-wrap lg:items-center lg:gap-x-8 xl:rounded-control xl:py-2">
      {groups.map((group) => (
        <div key={group.label} className="flex flex-col gap-2 md:flex-row md:items-center md:gap-4">
          {/* Поки групи стоять одна під одною, однакова ширина назв вирівнює чипи. */}
          <p className="font-mono text-label uppercase text-ink-muted md:w-40 md:flex-none lg:w-auto">{group.label}</p>
          <ul aria-label={group.label} className="flex flex-wrap gap-2">
            {group.tools.map((tool) => (
              <li key={tool} className="rounded-control bg-surface-muted px-3 py-2 text-caption text-ink">
                {tool}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
