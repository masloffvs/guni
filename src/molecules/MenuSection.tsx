import type { ReactNode } from "react";

/** Группа пунктов меню. Разделитель между соседними группами рисуется сам. */
export function MenuSection({ title, children }: { title?: string; children: ReactNode }) {
  return (
    <div role="group" aria-label={title} className="border-outline py-1.5 not-first:border-t">
      {title && <div className="text-muted px-4 py-1 text-xs">{title}</div>}
      {children}
    </div>
  );
}
