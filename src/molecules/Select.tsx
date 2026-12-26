import { Fragment, type ReactNode } from "react";
import { Icon } from "../atoms/Icon";
import { Popover } from "../atoms/Popover";
import { cn } from "../lib/cn";
import { rove } from "../lib/rove";
import { MenuItem } from "./MenuItem";

export interface SelectOption {
  value: string;
  label: string;
  /** Draw a divider before the item */
  divider?: boolean;
  /** Shown after the label, for example a status icon */
  trailing?: ReactNode;
}

interface Props {
  label: string;
  options: SelectOption[];
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  icon?: ReactNode;
  className?: string;
  /** "picker" is the project switch in the top bar: taller, neutral text, no arrow */
  variant?: "filter" | "picker";
}

export function Select({ label, options, value, onChange, placeholder = label, icon, className, variant = "filter" }: Props) {
  const current = options.find((o) => o.value === value);
  return (
    <Popover
      onOpen={(panel) => (panel.querySelector<HTMLElement>('[aria-selected="true"]') ?? panel.querySelector<HTMLElement>('[role="option"]'))?.focus()}
      trigger={(props) => (
        <button
          type="button"
          aria-label={`${label}: ${current?.label ?? placeholder}`}
          aria-haspopup="listbox"
          className={cn(
            "border-outline hover:bg-hover inline-flex cursor-pointer items-center rounded-full border font-medium whitespace-nowrap",
            variant === "picker" ? "h-9 gap-2 px-4" : "text-primary h-8 gap-1.5 pr-2 pl-3.5",
            className,
          )}
          {...props}
        >
          {icon}
          <span className="max-w-48 truncate">{current?.label ?? placeholder}</span>
          {variant === "filter" && <Icon name="dropdown" />}
        </button>
      )}
    >
      {(close) => (
        <div role="listbox" aria-label={label} onKeyDown={(e) => rove(e, '[role="option"]')} className="py-1.5">
          {options.map((o) => (
            <Fragment key={o.value}>
              {o.divider && <hr className="border-outline my-1.5" />}
              <MenuItem
                role="option"
                checked={o.value === value}
                trailing={o.trailing}
                onClick={() => {
                  close();
                  onChange(o.value);
                }}
              >
                {o.label}
              </MenuItem>
            </Fragment>
          ))}
        </div>
      )}
    </Popover>
  );
}
