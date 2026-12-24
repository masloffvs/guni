import { memo } from "react";

export interface MetricProps {
  label: string;
  value: string | number;
  hint?: string;
}

/** Rendered in large groups that poll for data, so only changed metrics re-render. */
export const Metric = memo(function Metric({ label, value, hint }: MetricProps) {
  return (
    <div className="border-outline rounded-2xl border px-3 py-2">
      <dt className="text-muted truncate" title={label}>
        {label}
      </dt>
      <dd className="flex items-baseline gap-2">
        <span className="text-xl leading-7 whitespace-nowrap tabular-nums">{value}</span>
        <span className="text-muted text-xs whitespace-nowrap">{hint}</span>
      </dd>
    </div>
  );
});
