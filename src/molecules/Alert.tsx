import type { ReactNode } from "react";
import { Icon, tones } from "../atoms";
import { cn } from "../lib/cn";

interface Props {
  tone?: "warning" | "danger";
  children: ReactNode;
}

export function Alert({ tone = "warning", children }: Props) {
  return (
    <div role="alert" className={cn("mx-4 mb-3 flex items-start gap-2 rounded-xl px-3 py-1.5", tones[tone])}>
      <Icon name="warning" className="size-4 shrink-0 translate-y-0.5" />
      <div>{children}</div>
    </div>
  );
}
