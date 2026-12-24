import { useId, type ReactNode } from "react";

export interface Rank {
  key: string;
  label: ReactNode;
  value: number;
  /** Подпись справа, по умолчанию само число. */
  text?: string;
}

/** Список с полосками: кто больше. Числа подписаны, поэтому цвет один. */
export function RankBars({ title, rows, max, emptyText = "Пока пусто" }: { title: string; rows: Rank[]; max?: number; emptyText?: string }) {
  const titleId = useId();
  const top = max ?? Math.max(1e-9, ...rows.map((r) => r.value));
  return (
    <section aria-labelledby={titleId} className="border-outline flex min-w-0 flex-col gap-2 rounded-2xl border px-4 py-3">
      <h3 id={titleId} className="text-[0.9375rem]">{title}</h3>
      {rows.length ? (
        <ul className="flex flex-col gap-2">
          {rows.map((r) => (
            <li key={r.key} className="flex flex-col gap-1">
              <div className="flex items-baseline gap-3">
                <span className="min-w-0 flex-1 truncate">{r.label}</span>
                <span className="text-muted shrink-0 text-xs tabular-nums">{r.text ?? r.value}</span>
              </div>
              <div aria-hidden className="bg-field h-1.5 overflow-hidden rounded-full">
                <div className="bg-series-1 h-full rounded-full" style={{ width: `${Math.min(100, (r.value / top) * 100)}%` }} />
              </div>
            </li>
          ))}
        </ul>
      ) : <p className="text-muted">{emptyText}</p>}
    </section>
  );
}
