import type { ComponentProps, ReactNode } from "react";
import { Icon } from "../atoms/Icon";
import { cn } from "../lib/cn";

type Props = Omit<ComponentProps<"input">, "type"> & { label: string; trailing?: ReactNode };

export function SearchField({ label, trailing, className, ...props }: Props) {
  return (
    <div className={cn("border-outline focus-within:border-primary focus-within:ring-primary flex h-9 items-center gap-2 rounded-lg border px-2.5 focus-within:ring-1", className)}>
      <Icon name="search" className="size-4" />
      <input type="search" aria-label={label} placeholder={label} className="placeholder:text-muted h-full min-w-0 flex-1 bg-transparent outline-none" {...props} />
      {trailing}
    </div>
  );
}
