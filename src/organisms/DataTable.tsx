import { useState, type ReactNode } from "react";
import { Checkbox } from "../atoms/Checkbox";
import { Pagination } from "../molecules/Pagination";
import { SortHeader } from "../molecules/SortHeader";
import { cn } from "../lib/cn";
import { useTableSort, type SortOrder } from "./useTableSort";
import { useLocale, useMessages } from "../i18n";

export interface Column<T> {
  header: string;
  cell: (row: T) => ReactNode;
  /** Sort value. Without it the column is not sortable. */
  sort?: (row: T) => string | number;
  numeric?: boolean;
}

interface Props<T> {
  columns: Column<T>[];
  rows: T[];
  rowKey: (row: T) => string;
  /** Sort order language, the I18nProvider locale by default */
  locale?: string;
  initialSort?: SortOrder;
  /** Together with onSelectedChange enables the checkbox column. Values are keys from rowKey. */
  selected?: ReadonlySet<string>;
  onSelectedChange?: (selected: Set<string>) => void;
  pageSize?: number;
  emptyText?: string;
  selectAllLabel?: string;
  selectRowLabel?: string;
}

const head = "h-8 px-1.5 font-medium whitespace-nowrap first:pl-4";
const body = "h-[30px] px-1.5 whitespace-nowrap first:pl-4";

export function DataTable<T>({
  columns,
  rows,
  rowKey,
  locale,
  initialSort,
  selected,
  onSelectedChange,
  pageSize,
  emptyText,
  selectAllLabel,
  selectRowLabel,
}: Props<T>) {
  const t = useMessages();
  const current = useLocale();
  const { order, sorted, toggle } = useTableSort(columns, rows, locale ?? current, initialSort);
  const [wanted, setPage] = useState(0);
  const page = pageSize ? Math.min(wanted, Math.max(0, Math.ceil(rows.length / pageSize) - 1)) : 0;
  const visible = pageSize ? sorted.slice(page * pageSize, (page + 1) * pageSize) : sorted;

  const selectable = Boolean(selected && onSelectedChange);
  const picked = rows.filter((r) => selected?.has(rowKey(r))).length;

  const mark = (keys: string[], on: boolean) => {
    const next = new Set(selected);
    for (const key of keys) {
      if (on) next.add(key);
      else next.delete(key);
    }
    onSelectedChange?.(next);
  };

  return (
    <div className="mx-4 shrink-0">
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="border-line bg-header border-y">
              {selectable && (
                <th scope="col" className={cn(head, "w-10")}>
                  <Checkbox
                    aria-label={selectAllLabel ?? t.selectAllRows}
                    checked={rows.length > 0 && picked === rows.length}
                    indeterminate={picked > 0 && picked < rows.length}
                    onChange={(e) => mark(rows.map(rowKey), e.target.checked)}
                    className="align-middle"
                  />
                </th>
              )}
              {columns.map((c) => {
                const direction = order?.header === c.header ? order.dir : undefined;
                return (
                  <th
                    key={c.header}
                    scope="col"
                    aria-sort={direction ? (direction === 1 ? "ascending" : "descending") : undefined}
                    className={cn(head, "border-outline border-r last:border-r-0", c.numeric && "text-right")}
                  >
                    {c.sort ? <SortHeader label={c.header} direction={direction} onClick={() => toggle(c.header)} /> : c.header}
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {visible.map((row) => {
              const key = rowKey(row);
              const on = selected?.has(key) ?? false;
              return (
                <tr key={key} aria-selected={selectable ? on : undefined} className={cn("border-line border-b", on ? "bg-primary-soft" : "hover:bg-frame")}>
                  {selectable && (
                    <td className={body}>
                      <Checkbox aria-label={`${selectRowLabel ?? t.selectRow} ${key}`} checked={on} onChange={(e) => mark([key], e.target.checked)} className="align-middle" />
                    </td>
                  )}
                  {columns.map((c) => (
                    <td key={c.header} className={cn(body, c.numeric && "text-right tabular-nums")}>
                      {c.cell(row)}
                    </td>
                  ))}
                </tr>
              );
            })}
            {!visible.length && (
              <tr className="border-line border-b">
                <td colSpan={columns.length + (selectable ? 1 : 0)} className={cn(body, "text-muted")}>
                  {emptyText ?? t.noRows}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      {pageSize && <Pagination page={page} pageSize={pageSize} total={rows.length} onChange={setPage} />}
    </div>
  );
}
