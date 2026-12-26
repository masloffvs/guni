import type { ComponentProps } from "react";
import { cn } from "../lib/cn";

const variants = {
  filled: "bg-action text-white hover:bg-action-hover",
  outline: "border border-outline bg-surface text-primary hover:bg-hover",
  text: "text-primary hover:bg-hover",
  // for irreversible actions: the dark theme's danger is light, so its label is dark
  danger: "bg-danger text-[light-dark(white,#2b0b09)] hover:brightness-110",
};

export type ButtonProps = ComponentProps<"button"> & { variant?: keyof typeof variants };

export function Button({ variant = "outline", className, ...props }: ButtonProps) {
  return (
    <button
      type="button"
      className={cn(
        "inline-flex h-8 cursor-pointer items-center justify-center gap-1.5 rounded-full px-3.5 font-medium whitespace-nowrap disabled:pointer-events-none disabled:opacity-45",
        variants[variant],
        className,
      )}
      {...props}
    />
  );
}
