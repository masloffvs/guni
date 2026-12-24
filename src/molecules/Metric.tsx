import { block } from "million/react";
import type { FC } from "react";

export interface MetricProps {
  label: string;
  value: string | number;
  hint?: string;
}

function MetricView({ label, value, hint }: MetricProps) {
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
}

/** Million block: при опросе обновляются только изменившиеся текстовые узлы. `as="div"` оставляет разметку dl валидной. */
// Типы million отстают от React 19, поэтому приведение
export const Metric = block(MetricView, { as: "div" }) as unknown as FC<MetricProps>;
