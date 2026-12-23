import type { ComponentProps } from "react";
import { cn } from "../lib/cn";

type Props = Omit<ComponentProps<"input">, "type" | "role">;

export function Switch({ className, ...props }: Props) {
  return (
    <input
      type="checkbox"
      role="switch"
      className={cn(
        "bg-field checked:bg-action relative h-4 w-9 shrink-0 cursor-pointer appearance-none rounded-full transition-colors disabled:cursor-default disabled:opacity-45",
        "before:bg-ink before:absolute before:-top-0.5 before:left-0 before:size-5 before:rounded-full before:transition-transform",
        "checked:before:bg-primary-hover checked:before:translate-x-4",
        className,
      )}
      {...props}
    />
  );
}
