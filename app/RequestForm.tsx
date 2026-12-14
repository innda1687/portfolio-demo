"use client";

import { useActionState, useEffect, useRef, type FormEvent, type ReactNode } from "react";
import { Button } from "@/components/Button";
import { FormField } from "@/components/FormField";
import { sendRequest } from "./actions";
import type { content } from "./content";
import { TRAP_NAME, initialRequestState, type RequestField } from "./request";

const fields: RequestField[] = ["name", "email", "message"];

const fieldId = (field: RequestField) => `request-${field}`;

/** Форма заявки: перевірка на сервері, зведення помилок і повідомлення про успіх. */
export function RequestForm({ t, note }: { t: (typeof content)["en"]["form"]; note?: ReactNode }) {
  const [state, formAction, pending] = useActionState(sendRequest, initialRequestState);
  const summaryRef = useRef<HTMLDivElement>(null);
  /* Ref, а не pending: друге натискання може прийти раніше, ніж сторінка перемалюється. */
  const sending = useRef(false);

  useEffect(() => {
    sending.current = false;
    if (state.status === "errors" || state.status === "failed") summaryRef.current?.focus();
  }, [state]);

  const preventRepeat = (event: FormEvent) => {
    if (sending.current) event.preventDefault();
    else sending.current = true;
  };

  const done = state.status === "success";
  const invalid = fields.filter((field) => state.errors[field]);
  const errorText = (field: RequestField) => {
    const code = state.errors[field];
    return code && t.errors[code];
  };
  const fieldProps = (field: RequestField) => ({
    id: fieldId(field),
    name: field,
    label: t.labels[field],
    variant: "filled" as const,
    defaultValue: state.values[field],
    error: Boolean(state.errors[field]),
    errorText: errorText(field),
    errorPrefix: t.errorPrefix,
  });

  return (
    <div className="font-sans">
      {/* Контейнер є на сторінці завжди: інакше скрінрідер не прочитає повідомлення. */}
      <div role="status" className={done ? "rounded-card bg-canvas p-8 text-title text-ink" : undefined}>
        {done ? t.success : null}
      </div>

      {!done && (
        <div className="flex flex-col gap-6">
          {state.status === "failed" && (
            <div
              ref={summaryRef}
              tabIndex={-1}
              role="alert"
              className="scroll-mt-section rounded-card border border-danger p-6 text-body text-danger"
            >
              {t.failed}
            </div>
          )}

          {invalid.length > 0 && (
            <div
              ref={summaryRef}
              tabIndex={-1}
              aria-labelledby="request-errors-title"
              role="group"
              className="flex scroll-mt-section flex-col gap-3 rounded-card border border-danger p-6 text-danger"
            >
              <h3 id="request-errors-title" className="text-title">
                {t.summaryTitle}
              </h3>
              <ul className="flex flex-col gap-2 text-body">
                {invalid.map((field) => (
                  <li key={field}>
                    <a href={`#${fieldId(field)}`} className="underline">
                      {errorText(field)}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <form action={formAction} onSubmit={preventRepeat} noValidate className="relative grid gap-4 md:grid-cols-2">
            <FormField {...fieldProps("name")} autoComplete="name" />
            <FormField {...fieldProps("email")} type="email" autoComplete="email" />
            <div className="md:col-span-2">
              <FormField {...fieldProps("message")} multiline hint={t.messageHint} />
            </div>

            {/* Пастка для ботів: людина її не бачить, не чує й не може вибрати клавішею Tab. */}
            <div aria-hidden="true" className="sr-only">
              <label htmlFor="request-check">Не заповнюйте це поле</label>
              <input id="request-check" name={TRAP_NAME} type="text" tabIndex={-1} autoComplete="off" />
            </div>

            <div className="flex flex-wrap items-center gap-6 md:col-span-2">
              <Button type="submit" variant="dark" size="lg" disabled={pending}>
                {pending ? t.sending : t.bookCall}
              </Button>
              {note}
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
