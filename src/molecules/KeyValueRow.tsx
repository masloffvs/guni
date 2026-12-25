import type { ReactNode } from "react";

export function KeyValueRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="border-line grid grid-cols-[2fr_3fr] sm:grid-cols-[minmax(8rem,13rem)_1fr] gap-3 border-b py-1.5">
      <dt className="text-muted">{label}</dt>
      <dd className="min-w-0 break-words">{children}</dd>
    </div>
  );
}
