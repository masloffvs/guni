import type { ReactNode } from "react";

/** Group of menu items. The divider between adjacent groups is drawn automatically. */
export function MenuSection({ title, children }: { title?: string; children: ReactNode }) {
  return (
    <div role="group" aria-label={title} className="border-outline py-1.5 not-first:border-t">
      {title && <div className="text-muted px-4 py-1 text-xs">{title}</div>}
      {children}
    </div>
  );
}
