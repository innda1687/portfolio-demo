import { draftMode } from "next/headers";

/* Кнопка «Вийти з превʼю». POST, щоб попереднє завантаження посилань не вимикало режим. */
export async function POST() {
  (await draftMode()).disable();
  /* 303: після форми браузер відкриває головну звичайним GET. */
  return new Response(null, { status: 303, headers: { Location: "/" } });
}
