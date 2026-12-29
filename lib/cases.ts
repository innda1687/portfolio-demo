import { createReader } from "@keystatic/core/reader";
import { cacheLife } from "next/cache";
import keystaticConfig from "@/keystatic.config";

/** Кейси з content/cases у порядку поля «Порядок». Читаються під час збірки. */
export async function getCases() {
  "use cache";
  /* Новий вміст зʼявляється з новою збіркою: її запускає коміт із /keystatic. */
  cacheLife("max");
  const entries = await createReader(process.cwd(), keystaticConfig).collections.cases.all();
  return entries
    .map(({ slug, entry }) => ({
      slug,
      ...entry,
      /* Чи є що показати на сторінці кейсу: тоді картка веде на неї. */
      hasPage:
        entry.gallery.length > 0 ||
        [entry.problem, entry.process, entry.solution, entry.result].some((text) =>
          Object.values(text).some((value) => value.trim()),
        ),
    }))
    .sort((a, b) => a.order - b.order || a.name.localeCompare(b.name));
}

export type Case = Awaited<ReturnType<typeof getCases>>[number];
