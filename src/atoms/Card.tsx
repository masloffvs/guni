import type { ComponentProps } from "react";
import { cn } from "../lib/cn";

/** Tinted card without a border. For an outlined block use Panel. */
export function Card({ className, ...props }: ComponentProps<"div">) {
  return <div className={cn("bg-subtle rounded-2xl p-4", className)} {...props} />;
}
