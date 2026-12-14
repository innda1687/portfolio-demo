/* Спільне для форми заявки та серверної функції. */

export const MESSAGE_LIMIT = 1000;

export type RequestField = "name" | "email" | "message";

export type RequestError = "nameEmpty" | "emailEmpty" | "emailFormat" | "messageEmpty" | "messageLong";

export type RequestState = {
  /** failed: заявка правильна, але лист не вдалося надіслати. */
  status: "idle" | "errors" | "failed" | "success";
  /** Введене людиною: повертається разом із помилками, щоб поля не стирались. */
  values: Record<RequestField, string>;
  /** Коди помилок: тексти підставляє форма мовою сторінки. */
  errors: Partial<Record<RequestField, RequestError>>;
};

export const initialRequestState: RequestState = {
  status: "idle",
  values: { name: "", email: "", message: "" },
  errors: {},
};

/* Назва пастки для ботів: не схожа на поля контактів, щоб браузер її не заповнив. */
export const TRAP_NAME = "hp_check";
