import type { AnchorHTMLAttributes } from "react";
import { cn } from "../lib/cn";

export function TextLink({ className, ...props }: AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a
      className={cn("text-primary decoration-primary/30 hover:decoration-primary underline underline-offset-4", className)}
      {...props}
    />
  );
}
