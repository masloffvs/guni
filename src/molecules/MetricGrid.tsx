import type { ReactNode } from "react";

export function MetricGrid({ children }: { children: ReactNode }) {
  return <dl className="grid grid-cols-2 sm:grid-cols-[repeat(auto-fill,minmax(10rem,1fr))] gap-2 px-4">{children}</dl>;
}
