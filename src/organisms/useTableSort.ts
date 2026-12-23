import { useState } from "react";

export interface SortOrder {
  header: string;
  dir: 1 | -1;
}

const compare = (a: string | number, b: string | number, locale: string) =>
  typeof a === "number" && typeof b === "number" ? a - b : String(a).localeCompare(String(b), locale);

export function useTableSort<T>(
  columns: { header: string; sort?: (row: T) => string | number }[],
  rows: T[],
  locale: string,
  initial?: SortOrder,
) {
  const [order, setOrder] = useState<SortOrder | undefined>(initial);
  const by = columns.find((c) => c.header === order?.header)?.sort;
  const sorted = by ? [...rows].sort((a, b) => compare(by(a), by(b), locale) * order!.dir) : rows;
  const toggle = (header: string) => setOrder((o) => ({ header, dir: o?.header === header && o.dir === 1 ? -1 : 1 }));
  return { order, sorted, toggle };
}
