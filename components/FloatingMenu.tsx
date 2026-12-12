import { Button } from "./Button";
import { Navigation, type NavigationItem } from "./Navigation";

export type FloatingMenuProps = {
  /** Чи показувати капсулу. Сторінка вмикає її, коли шапка зникла з екрана. */
  visible: boolean;
  /** Імʼя: лише на вузькому екрані, веде на початок сторінки. */
  name: string;
  /** Пункти меню. */
  items: NavigationItem[];
  /** Назва кнопки меню на вузькому екрані. */
  menuLabel: string;
  /** Кнопка дії: лише на широкому екрані. */
  action: { label: string; href: string };
};

/** Меню, що плаває вгорі під час прокручування: капсула з пунктами й кнопкою. */
export function FloatingMenu({ visible, name, items, menuLabel, action }: FloatingMenuProps) {
  return (
    /* invisible прибирає сховану капсулу і з клавіатури, і з читачів екрана. */
    <div
      className={`pointer-events-none fixed inset-x-0 top-3 z-20 flex justify-center px-4 transition-all duration-200 motion-reduce:transition-none ${
        visible ? "opacity-100" : "invisible -translate-y-full opacity-0"
      }`}
    >
      <div className="pointer-events-auto flex w-full items-center justify-between gap-6 rounded-control border border-line bg-surface p-2 font-sans lg:w-auto">
        <a href="#top" className="px-4 text-title whitespace-nowrap text-ink lg:hidden">
          {name}
        </a>
        <Navigation items={items} menuLabel={menuLabel} />
        <div className="hidden lg:block">
          <Button href={action.href} arrow>
            {action.label}
          </Button>
        </div>
      </div>
    </div>
  );
}
