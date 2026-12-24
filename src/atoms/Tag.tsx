import type { ReactNode } from "react";

/** Solid label such as "Preview" or "Sandbox". Use Badge for statuses. */
export function Tag({ children }: { children: ReactNode }) {
  return <span className="bg-tag inline-block rounded px-1.5 text-xs leading-5 font-medium text-white">{children}</span>;
}
