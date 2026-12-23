import type { ComponentProps, ReactNode } from "react";
import { Switch } from "../atoms/Switch";

export function SwitchField({ label, ...props }: ComponentProps<typeof Switch> & { label: ReactNode }) {
  return (
    <label className="flex h-7 cursor-pointer items-center gap-2.5">
      <Switch {...props} />
      <span>{label}</span>
    </label>
  );
}
