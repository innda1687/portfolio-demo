export type Job = {
  /** Роки роботи, наприклад `2021 — 2026`. */
  period: string;
  /** Посада. */
  title: string;
  /** Компанія й країна. */
  place: string;
  /** Що робили, одне-два речення. */
  text: string;
};

export type CareerListProps = {
  /** Місця роботи, найновіше першим. */
  jobs: Job[];
};

/** Картка з досвідом роботи: роки ліворуч, посада, компанія й опис праворуч. */
export function CareerList({ jobs }: CareerListProps) {
  return (
    <ol className="flex h-full flex-col gap-8 rounded-card bg-surface p-8 font-sans">
      {jobs.map((job) => (
        /* На вузькому екрані роки стоять над посадою. */
        <li key={`${job.period} ${job.title}`} className="grid gap-2 md:grid-cols-4 md:gap-4">
          <p className="pt-2 font-mono text-label uppercase text-link">{job.period}</p>
          <div className="flex flex-col gap-2 md:col-span-3">
            <h3 className="text-title text-ink">{job.title}</h3>
            <p className="text-body text-ink">{job.place}</p>
            <p className="text-body text-ink-muted">{job.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
