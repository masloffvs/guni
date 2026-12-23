import type { ReactNode } from "react";
import { cn } from "../lib/cn";

export function Panel({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn("border-outline rounded-2xl border", className)}>{children}</div>;
}
