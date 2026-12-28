"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/** Обгортка сторінки з шапкою й підвалом. Адмінка /keystatic показується без них. */
export function SiteFrame({ header, footer, children }: { header: ReactNode; footer: ReactNode; children: ReactNode }) {
  if (usePathname().startsWith("/keystatic")) return children;
  return (
    <div id="top" className="px-4 pb-8 md:px-8">
      <div className="mx-auto max-w-content">
        {header}
        {children}
        {footer}
      </div>
    </div>
  );
}
