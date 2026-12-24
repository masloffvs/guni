import type { ReactNode } from "react";

/** Pill with a set of actions, like "Create new" in BigQuery. */
export function ButtonGroup({ label, children }: { label?: string; children: ReactNode }) {
  return (
    <div>
      <div className="text-muted mb-0.5 h-5 px-3 text-xs">{label}</div>
      <div role="group" aria-label={label} className="border-line flex flex-wrap items-center gap-2 rounded-3xl border p-2">
        {children}
      </div>
    </div>
  );
}
