import type { ComponentProps, ReactNode } from "react";
import { cn } from "../lib/cn";

type Props = ComponentProps<"button"> & { icon: ReactNode; label: string };

export function IconButton({ icon, label, className, ...props }: Props) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      className={cn(
        "text-muted hover:bg-hover grid size-8 shrink-0 cursor-pointer place-items-center rounded-full disabled:pointer-events-none disabled:opacity-45",
        className,
      )}
      {...props}
    >
      {icon}
    </button>
  );
}
