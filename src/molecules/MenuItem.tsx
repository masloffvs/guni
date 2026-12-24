import type { ComponentProps, ReactNode } from "react";
import { Icon } from "../atoms/Icon";
import { cn } from "../lib/cn";

type Props = ComponentProps<"button"> & {
  /** true or false shows the check mark column, undefined is a plain item */
  checked?: boolean;
  hint?: ReactNode;
  trailing?: ReactNode;
};

export function MenuItem({ checked, hint, trailing, children, className, role, ...props }: Props) {
  return (
    <button
      type="button"
      tabIndex={-1}
      role={role ?? (checked === undefined ? "menuitem" : "menuitemcheckbox")}
      aria-checked={role === "option" ? undefined : checked}
      aria-selected={role === "option" ? checked : undefined}
      className={cn(
        "hover:bg-hover focus-visible:bg-hover flex min-h-8 w-full cursor-pointer items-center gap-3 px-4 py-1 text-left outline-none disabled:pointer-events-none disabled:opacity-45",
        className,
      )}
      {...props}
    >
      {checked !== undefined && <Icon name="check" className={cn("size-4", !checked && "invisible")} />}
      <span className="min-w-0 flex-1">
        <span className="flex items-center gap-2 whitespace-nowrap">
          {children}
          {trailing}
        </span>
        {hint && <span className="text-muted block">{hint}</span>}
      </span>
    </button>
  );
}
