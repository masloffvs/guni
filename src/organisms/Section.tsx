import type { ReactNode } from "react";

export function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="px-6 pt-3 pb-1.5 text-[0.9375rem]">{title}</h2>
      {children}
    </section>
  );
}
