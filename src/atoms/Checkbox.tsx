import { useEffect, useRef, type ComponentProps } from "react";
import { cn } from "../lib/cn";
import { Icon } from "./Icon";

type Props = Omit<ComponentProps<"input">, "type" | "ref"> & { indeterminate?: boolean };

export function Checkbox({ indeterminate = false, className, ...props }: Props) {
  const ref = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (ref.current) ref.current.indeterminate = indeterminate;
  }, [indeterminate]);

  return (
    <span className={cn("relative inline-grid size-4 shrink-0 place-items-center", className)}>
      <input
        ref={ref}
        type="checkbox"
        className="peer border-muted checked:border-action checked:bg-action indeterminate:border-action indeterminate:bg-action col-start-1 row-start-1 size-4 cursor-pointer appearance-none rounded-[3px] border-2 disabled:cursor-default disabled:opacity-45"
        {...props}
      />
      <Icon name="check" className="pointer-events-none col-start-1 row-start-1 size-3.5 text-white opacity-0 peer-checked:opacity-100 peer-indeterminate:opacity-0" />
      <span aria-hidden="true" className="pointer-events-none col-start-1 row-start-1 hidden h-0.5 w-2 bg-white peer-indeterminate:block" />
    </span>
  );
}
