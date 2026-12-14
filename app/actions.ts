"use server";

import { Resend } from "resend";
import { EMAIL } from "./content";
import { MESSAGE_LIMIT, TRAP_NAME, initialRequestState, type RequestState } from "./request";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Надсилає заявку листом через Resend. Ключ береться лише зі змінної середовища на сервері. */
async function deliver(name: string, email: string, message: string): Promise<boolean> {
  const key = process.env.RESEND_API_KEY;
  if (!key) {
    console.error("Заявку не надіслано: не задано RESEND_API_KEY.");
    return false;
  }

  try {
    const resend = new Resend(key);
    const { error } = await resend.emails.send(
      {
        /* Тестовий відправник Resend: пише лише на пошту власника акаунта. */
        from: "Портфоліо <onboarding@resend.dev>",
        /* CONTACT_EMAIL — куди надсилати заявки; без неї йдуть на пошту з сайту. */
        to: process.env.CONTACT_EMAIL || EMAIL,
        replyTo: email,
        subject: `Заявка з сайту від ${name.replace(/\s+/g, " ")}`,
        text: `Імʼя: ${name}\nПошта: ${email}\n\nПовідомлення:\n${message}`,
      },
      { signal: AbortSignal.timeout(10_000) },
    );
    /* У лог лише причина від Resend: без ключа й тексту заявки. */
    if (error) console.error(`Заявку не надіслано: ${error.name}: ${error.message}`);
    return !error;
  } catch (error) {
    console.error(`Заявку не надіслано: ${error instanceof Error ? error.message : "невідома помилка"}`);
    return false;
  }
}

/** Перевіряє заявку й надсилає її на пошту. */
export async function sendRequest(_previous: RequestState, formData: FormData): Promise<RequestState> {
  const read = (key: string) => {
    const value = formData.get(key);
    /* Браузер надсилає перенесення рядка двома символами, а людина бачить один. */
    return typeof value === "string" ? value.replace(/\r\n/g, "\n") : "";
  };

  /* Пастка заповнена — це бот: відповідаємо як на успіх і нічого не робимо. */
  if (read(TRAP_NAME)) return { ...initialRequestState, status: "success" };

  const values = { name: read("name"), email: read("email"), message: read("message") };
  const name = values.name.trim();
  const email = values.email.trim();
  const message = values.message.trim();
  const errors: RequestState["errors"] = {};

  if (!name) errors.name = "nameEmpty";

  if (!email) errors.email = "emailEmpty";
  else if (!emailPattern.test(email)) errors.email = "emailFormat";

  if (!message) errors.message = "messageEmpty";
  else if (message.length > MESSAGE_LIMIT) errors.message = "messageLong";

  if (Object.keys(errors).length > 0) return { status: "errors", values, errors };

  /* Не надіслалось — кажемо чесно й повертаємо введене, щоб воно не зникло. */
  if (!(await deliver(name, email, message))) return { status: "failed", values, errors: {} };

  return { ...initialRequestState, status: "success" };
}
