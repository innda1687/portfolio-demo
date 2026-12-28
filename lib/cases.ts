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
    .map(({ slug, entry }) => ({ slug, ...entry }))
    .sort((a, b) => a.order - b.order || a.name.localeCompare(b.name));
}

export type Case = Awaited<ReturnType<typeof getCases>>[number];
