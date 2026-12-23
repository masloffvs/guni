import type { ComponentProps, ReactNode } from "react";
import { Checkbox } from "../atoms/Checkbox";

export function CheckboxField({ label, ...props }: ComponentProps<typeof Checkbox> & { label: ReactNode }) {
  return (
    <label className="flex h-7 cursor-pointer items-center gap-3">
      <Checkbox {...props} />
      <span>{label}</span>
    </label>
  );
}
