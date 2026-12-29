import { draftMode } from "next/headers";
import { redirect } from "next/navigation";
import { getPreviewAccess } from "@/lib/preview";

/* Сюди веде кнопка превʼю в адмінці. Вмикає режим чернеток і переходить на сторінку з `to`. */
export async function GET(request: Request) {
  /* Без входу в Keystatic превʼю не вмикаємо, а відправляємо увійти. */
  if (!(await getPreviewAccess())) redirect("/keystatic");

  const { origin, searchParams } = new URL(request.url);
  /* Переходимо лише в межах свого сайту. */
  const to = new URL(searchParams.get("to") ?? "/", origin);
  (await draftMode()).enable();
  redirect(to.origin === origin ? `${to.pathname}${to.search}` : "/");
}
