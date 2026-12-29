import { draftMode } from "next/headers";
import { getPreviewAccess, PREVIEW_REF, repo } from "@/lib/preview";

const types: Record<string, string> = {
  png: "image/png",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  gif: "image/gif",
  webp: "image/webp",
  avif: "image/avif",
  svg: "image/svg+xml",
};

/* Картинки кейсів у превʼю: беруться з GitHub, бо в розгорнутому сайті нових файлів ще немає. */
export async function GET(request: Request) {
  const notFound = () => new Response("Not Found", { status: 404 });
  /* Адресу читаємо першою: так маршрут не збирається наперед. */
  const path = new URL(request.url).searchParams.get("path") ?? "";
  if (!(await draftMode()).isEnabled) return notFound();

  const type = types[path.split(".").pop()!.toLowerCase()];
  /* Лише картинки з теки обкладинок, без виходу за її межі. */
  if (!type || !path.startsWith("/images/cases/") || path.split("/").includes("..") || path.includes("\\")) {
    return notFound();
  }

  const access = await getPreviewAccess();
  if (!repo || !access?.token) return notFound();

  const file = path.split("/").map(encodeURIComponent).join("/");
  const response = await fetch(`https://raw.githubusercontent.com/${repo}/${PREVIEW_REF}/public${file}`, {
    headers: { Authorization: `Bearer ${access.token}` },
    cache: "no-store",
  });
  if (!response.ok) return notFound();

  return new Response(response.body, {
    headers: {
      "Content-Type": type,
      "Cache-Control": "private, no-store",
      "X-Content-Type-Options": "nosniff",
      /* SVG не повинен виконувати скрипти на нашому домені. */
      "Content-Security-Policy": "default-src 'none'; style-src 'unsafe-inline'; sandbox",
    },
  });
}
