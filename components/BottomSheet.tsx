"use client";

import { useId, useRef, useSyncExternalStore, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { Button } from "./Button";

export type BottomSheetProps = {
  /** `id` панелі, щоб її можна було відкрити ще й іншою кнопкою (`showModal()`). */
  id?: string;
  /** Текст кнопки, що відкриває панель. */
  triggerLabel: string;
  /** Заголовок панелі. */
  title: string;
  /** Підпис кнопки закриття для скрінрідера. */
  closeLabel: string;
  /** Рядок поруч із кнопкою відкриття. */
  note?: ReactNode;
  /** Лівий стовпчик під заголовком. */
  intro?: ReactNode;
  /** Правий стовпчик, зазвичай форма. */
  children: ReactNode;
};

/** Кнопка й панель, що виїжджає знизу поверх сторінки. Панель бере тему сторінки, а не блока з кнопкою. */
export function BottomSheet({ id, triggerLabel, title, closeLabel, note, intro, children }: BottomSheetProps) {
  /* Рідний dialog: сам утримує фокус, закривається клавішею Esc і повертає фокус на кнопку. */
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  /* На сервері document немає, тому панель зʼявляється вже в браузері. */
  const inBrowser = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );

  return (
    <>
      <div className="flex flex-wrap items-center gap-6">
        <Button variant="dark" size="lg" onClick={() => dialog.current?.showModal()}>
          {triggerLabel}
        </Button>
        {note}
      </div>

      {inBrowser &&
        createPortal(
          <dialog
            id={id}
            ref={dialog}
            aria-labelledby={titleId}
            /* Клік по затемненню потрапляє в сам dialog: вміст займає його повністю. */
            onClick={(event) => {
              if (event.target === event.currentTarget) event.currentTarget.close();
            }}
            className="mx-0 mt-auto mb-0 w-full max-w-full translate-y-full overscroll-contain rounded-t-card bg-surface font-sans text-ink transition-transform duration-300 open:translate-y-0 motion-reduce:transition-none starting:open:translate-y-full"
          >
            <div className="relative mx-auto grid max-w-content gap-8 px-6 pt-section-sm pb-8 md:px-8 lg:grid-cols-5">
              <button
                type="button"
                aria-label={closeLabel}
                onClick={() => dialog.current?.close()}
                className="absolute top-4 right-4 cursor-pointer rounded-control p-3 text-ink hover:bg-surface-muted"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M5 5l14 14M19 5L5 19" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </button>
              <div className="flex flex-col gap-4 lg:col-span-2">
                <h2 id={titleId} className="text-display-sm">
                  {title}
                </h2>
                {intro}
              </div>
              <div className="lg:col-span-3">{children}</div>
            </div>
          </dialog>,
          document.body,
        )}
    </>
  );
}
