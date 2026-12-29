import { createReader } from "@keystatic/core/reader";
import { createGitHubReader } from "@keystatic/core/reader/github";
import { cacheLife } from "next/cache";
import { draftMode } from "next/headers";
import keystaticConfig from "@/keystatic.config";
import { getPreviewAccess, PREVIEW_REF, repo } from "./preview";

type Reader = ReturnType<typeof createReader<NonNullable<typeof keystaticConfig.collections>, Record<string, never>>>;

const localReader = () => createReader(process.cwd(), keystaticConfig) as unknown as Reader;

/* Усі кейси разом із чернетками, у порядку поля «Порядок». */
async function readCases(reader: Reader) {
  const entries = await reader.collections.cases.all();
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

/** Те, що бачать відвідувачі: без чернеток. Читається під час збірки. */
export async function getPublishedCases() {
  "use cache";
  /* Новий вміст зʼявляється з новою збіркою: її запускає коміт із /keystatic. */
  cacheLife("max");
  return (await readCases(localReader())).filter((item) => !item.draft);
}

/* Превʼю в GitHub-режимі читає свіжий вміст з main, тому деплою чекати не треба.
   Картинки віддає /preview/asset: нових файлів у розгорнутому сайті ще немає. */
async function readFromGitHub(token: string) {
  const reader = createGitHubReader(keystaticConfig, { repo: repo!, ref: PREVIEW_REF, token });
  const viaPreview = (path: string) => `/preview/asset?path=${encodeURIComponent(path)}`;
  return (await readCases(reader as unknown as Reader)).map((item) => ({
    ...item,
    cover: viaPreview(item.cover),
    gallery: item.gallery.map((picture) => ({ ...picture, image: picture.image && viaPreview(picture.image) })),
  }));
}

/** Кейси для сторінок: у превʼю разом із чернетками, інакше лише опубліковані. */
export async function getCases() {
  if (!(await draftMode()).isEnabled) return getPublishedCases();
  const access = await getPreviewAccess();
  if (!access) return getPublishedCases();
  return access.token ? readFromGitHub(access.token) : readCases(localReader());
}

/** Найновіші спершу за полем «Дата»; кейси без дати йдуть після них у звичному порядку. */
export function latestCases<T extends { date: string | null }>(cases: T[], count: number) {
  return [...cases].sort((a, b) => (b.date ?? "").localeCompare(a.date ?? "")).slice(0, count);
}

export type Case = Awaited<ReturnType<typeof getPublishedCases>>[number];
