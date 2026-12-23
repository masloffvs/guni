import type { ReactNode } from "react";
import { cn } from "../lib/cn";
import { rove } from "../lib/rove";

export interface Tab {
  id: string;
  label: ReactNode;
}

interface Props {
  tabs: Tab[];
  value: string;
  onChange: (id: string) => void;
  label: string;
}

export function Tabs({ tabs, value, onChange, label }: Props) {
  return (
    <div role="tablist" aria-label={label} onKeyDown={(e) => rove(e, '[role="tab"]', "x")} className="border-line flex gap-2 overflow-x-auto border-b">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          type="button"
          role="tab"
          aria-selected={tab.id === value}
          tabIndex={tab.id === value ? 0 : -1}
          onClick={() => onChange(tab.id)}
          onFocus={() => onChange(tab.id)}
          className={cn(
            "relative h-9 cursor-pointer px-4 font-medium whitespace-nowrap -outline-offset-2",
            tab.id === value ? "text-primary after:bg-primary after:absolute after:inset-x-2 after:bottom-0 after:h-0.5" : "text-muted hover:bg-hover",
          )}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}
