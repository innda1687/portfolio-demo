import type { ReactNode } from "react";
import { Navigation, type NavigationItem } from "./Navigation";

export type FloatingMenuProps = {
  /** Чи показувати капсулу. Сторінка вмикає її, коли шапка зникла з екрана. */
  visible: boolean;
  /** Імʼя, веде на початок сторінки. */
  name: string;
  /** Пункти меню. */
  items: NavigationItem[];
  /** `href` поточної сторінки: цей пункт виділений. */
  activeHref?: string;
  /** Назва кнопки меню на вузькому екрані. */
  menuLabel: string;
  /** Те, що стоїть праворуч у шапці: мови, тема, кнопка. На телефоні сховане. */
  controls: ReactNode;
  /** Перемикачі, які на телефоні лежать у відкритому меню. Див. `compactControls` у `Navigation`. */
  compactControls?: ReactNode;
};

/** Меню, що плаває вгорі під час прокручування: така сама капсула, як шапка сторінки. */
export function FloatingMenu({ visible, name, items, activeHref, menuLabel, controls, compactControls }: FloatingMenuProps) {
  return (
    /* invisible прибирає сховану капсулу і з клавіатури, і з читачів екрана. */
    <div
      className={`pointer-events-none fixed inset-x-0 top-3 z-20 px-4 transition-all duration-200 motion-reduce:transition-none md:px-8 ${
        visible ? "opacity-100" : "invisible -translate-y-full opacity-0"
      }`}
    >
      <div className="pointer-events-auto mx-auto flex max-w-content items-center justify-between gap-4 rounded-card bg-surface py-2 pr-2 pl-6 font-sans lg:rounded-control">
        <a href="#top" className="order-1 text-title whitespace-nowrap text-ink">
          {name}
        </a>
        <div className="order-3 lg:order-2">
          <Navigation items={items} activeHref={activeHref} menuLabel={menuLabel} compactControls={compactControls} />
        </div>
        <div className="order-2 ml-auto hidden items-center gap-3 md:flex lg:order-3 lg:ml-0 lg:gap-6">{controls}</div>
      </div>
    </div>
  );
}
