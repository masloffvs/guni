import { useId, useState } from "react";
import { cn } from "../lib/cn";
import { useMessages } from "../i18n";

export interface Series {
  key: string;
  label: string;
}
export interface TimePoint {
  /** Start of the interval, ISO. */
  time: string;
  values: Record<string, number>;
}
interface Props {
  title: string;
  /** Up to five series: the order sets the color and the position in the bar, bottom to top. */
  series: Series[];
  points: TimePoint[];
  format?: (value: number) => string;
  formatTime: (iso: string) => string;
  emptyText?: string;
  /** Values are bytes: scale ticks are multiples of 1024. */
  bytes?: boolean;
  totalLabel?: string;
  /** What the caption shows without hover: the sum over all points, or the average over points with data (levels such as load or memory). */
  summary?: "sum" | "average";
  timeLabel?: string;
}

const fills = ["bg-series-1", "bg-series-2", "bg-series-3", "bg-series-4", "bg-series-5"];

/** Top of the scale: a round number slightly above the tallest bar. */
export function niceMax(value: number, bytes = false) {
  if (value <= 0) return 1;
  const unit = bytes ? 1024 ** Math.floor(Math.log2(value) / 10) : 1;
  const power = 10 ** Math.floor(Math.log10(value / unit)) * unit;
  return [1, 2, 4, 5, 10].map((n) => n * power).find((n) => n >= value)!;
}

/** Bars over time with stacked series. Exact numbers are shown on hover and in a hidden table. */
export function TimeBars({
  title, series, points, format = String, bytes, formatTime, emptyText, totalLabel, summary = "sum", timeLabel,
}: Props) {
  const t = useMessages();
  const [hover, setHover] = useState<number | null>(null);
  const titleId = useId();
  const sum = (p: TimePoint) => series.reduce((n, s) => n + (p.values[s.key] ?? 0), 0);
  const share = summary === "average" ? 1 / Math.max(1, points.filter((p) => sum(p) > 0).length) : 1;
  const total = points.reduce((n, p) => n + sum(p), 0) * share;
  const max = niceMax(Math.max(0, ...points.map(sum)), bytes);
  const active = hover === null ? undefined : points[hover];
  const shown = (key: string) => (active ? active.values[key] ?? 0 : points.reduce((n, p) => n + (p.values[key] ?? 0), 0) * share);

  return (
    <figure aria-labelledby={titleId} className="border-outline relative flex min-w-0 flex-col gap-2 rounded-2xl border px-4 py-3">
      <figcaption className="flex flex-wrap items-baseline gap-x-3">
        <span id={titleId} className="text-[0.9375rem]">{title}</span>
        <span className="text-muted ml-auto text-xs tabular-nums">{active ? `${formatTime(active.time)}: ${format(sum(active))}` : `${totalLabel ?? t.total}: ${format(total)}`}</span>
      </figcaption>
      {total === 0 ? (
        <div className="text-muted grid h-40 place-items-center">{emptyText ?? t.noData}</div>
      ) : (
        <>
          {series.length > 1 && (
            <ul className="flex flex-wrap gap-x-4 text-xs">
              {series.map((s, i) => (
                <li key={s.key} className="flex items-center gap-1.5">
                  <i className={cn("size-2 shrink-0 rounded-[2px]", fills[i])} />
                  {s.label}
                  <span className="text-muted tabular-nums">{format(shown(s.key))}</span>
                </li>
              ))}
            </ul>
          )}
          <div className="flex gap-2">
            <div aria-hidden className="text-muted flex h-40 flex-col justify-between text-right text-xs leading-none tabular-nums">
              {[max, max / 2, 0].map((v) => <span key={v}>{format(v)}</span>)}
            </div>
            <div className="min-w-0 flex-1">
              <div aria-hidden className="relative h-40" onMouseLeave={() => setHover(null)}>
                {["top-0", "top-1/2", "bottom-0"].map((place) => <i key={place} className={cn("border-line absolute inset-x-0 border-t", place)} />)}
                <div className="absolute inset-0 flex items-stretch gap-[2px]">
                  {points.map((p, i) => (
                    <div key={p.time} onMouseEnter={() => setHover(i)} className={cn("flex min-w-0 flex-1 flex-col-reverse items-center gap-[2px]", hover === i && "bg-hover")}>
                      {series.map((s, n) => {
                        const value = p.values[s.key] ?? 0;
                        const top = !series.slice(n + 1).some((o) => p.values[o.key]);
                        return value > 0 && (
                          <div key={s.key} className={cn("min-h-[2px] w-full max-w-6 shrink", fills[n], top && "rounded-t-[4px]")} style={{ height: `${(value / max) * 100}%` }} />
                        );
                      })}
                    </div>
                  ))}
                </div>
              </div>
              <div aria-hidden className="text-muted flex justify-between pt-1 text-xs tabular-nums">
                {[0, Math.floor((points.length - 1) / 2), points.length - 1].filter((n, i, all) => all.indexOf(n) === i)
                  .map((n) => <span key={n}>{formatTime(points[n]!.time)}</span>)}
              </div>
            </div>
          </div>
          <table className="sr-only">
            <caption>{title}</caption>
            <thead><tr><th>{timeLabel ?? t.time}</th>{series.map((s) => <th key={s.key}>{s.label}</th>)}</tr></thead>
            <tbody>
              {points.filter((p) => sum(p) > 0).map((p) => (
                <tr key={p.time}><th>{formatTime(p.time)}</th>{series.map((s) => <td key={s.key}>{format(p.values[s.key] ?? 0)}</td>)}</tr>
              ))}
            </tbody>
          </table>
        </>
      )}
    </figure>
  );
}
