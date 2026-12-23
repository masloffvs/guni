import type { ReactNode } from "react";
import { Icon } from "../atoms/Icon";

export function Accordion({ title, defaultOpen, children }: { title: string; defaultOpen?: boolean; children: ReactNode }) {
  return (
    <details open={defaultOpen} className="group">
      <summary className="bg-header flex h-10 cursor-pointer list-none items-center justify-between px-4 font-medium -outline-offset-2 [&::-webkit-details-marker]:hidden">
        {title}
        <Icon name="expandMore" className="size-5 group-open:rotate-180" />
      </summary>
      <div className="px-4 py-2">{children}</div>
    </details>
  );
}
