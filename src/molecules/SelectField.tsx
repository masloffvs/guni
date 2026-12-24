import { Help } from "../atoms/Help";
import { Icon } from "../atoms/Icon";
import { Popover } from "../atoms/Popover";
import { cn } from "../lib/cn";
import { rove } from "../lib/rove";
import { MenuItem } from "./MenuItem";
import type { SelectOption } from "./Select";
import { useMessages } from "../i18n";

interface Props {
  label: string;
  options: SelectOption[];
  value: string;
  onChange: (value: string) => void;
  help?: string;
  disabled?: boolean;
  className?: string;
}

/** Dropdown styled as a form field: full width, label on the border. */
export function SelectField({ label, options, value, onChange, help, disabled, className }: Props) {
  const t = useMessages();
  const current = options.find((o) => o.value === value);
  return (
    <div className={cn("relative flex", className)}>
      <Popover
        onOpen={(panel) => (panel.querySelector<HTMLElement>('[aria-selected="true"]') ?? panel.querySelector<HTMLElement>('[role="option"]'))?.focus()}
        trigger={(props) => (
          <button
            type="button"
            disabled={disabled}
            aria-label={`${label}: ${current?.label ?? t.notSelected}`}
            aria-haspopup="listbox"
            className={cn(
              "border-outline relative flex h-12 min-w-0 flex-1 cursor-pointer items-center justify-between gap-2 rounded-lg border px-3 text-left disabled:opacity-45",
              help && "pr-11",
            )}
            {...props}
          >
            <span className="text-muted absolute top-0 left-2 -translate-y-1/2 bg-[var(--field-bg,var(--color-surface))] px-1 text-xs">{label}</span>
            <span className="truncate">{current?.label}</span>
            <Icon name="dropdown" />
          </button>
        )}
      >
        {(close) => (
          <div role="listbox" aria-label={label} onKeyDown={(e) => rove(e, '[role="option"]')} className="py-1.5">
            {options.map((o) => (
              <MenuItem
                key={o.value}
                role="option"
                checked={o.value === value}
                onClick={() => {
                  close();
                  onChange(o.value);
                }}
              >
                {o.label}
              </MenuItem>
            ))}
          </div>
        )}
      </Popover>
      {/* the icon is inside the border but outside the button: nested interactive elements are not allowed */}
      {help && (
        <span className="absolute top-1/2 right-3 -translate-y-1/2">
          <Help text={help} />
        </span>
      )}
    </div>
  );
}
