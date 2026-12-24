import { useId, type ComponentProps, type ReactNode } from "react";
import { Help } from "../atoms/Help";
import { cn } from "../lib/cn";

type Props = ComponentProps<"input"> & {
  label: string;
  icon?: ReactNode;
  trailing?: ReactNode;
  error?: string;
  /** Hint behind the "?" icon */
  help?: string;
  /** Tall field for create pages */
  tall?: boolean;
};

/** Field with a floating label on the border. The label background comes from --field-bg. */
export function TextField({ label, icon, trailing, error, help, tall, className, id, ...props }: Props) {
  const auto = useId();
  const inputId = id ?? auto;
  return (
    <div className={className}>
      <div
        className={cn(
          "relative flex items-center gap-2 rounded-lg border px-3 focus-within:ring-1",
          tall ? "h-12" : "h-10",
          error ? "border-danger focus-within:ring-danger" : "border-outline focus-within:border-primary focus-within:ring-primary",
        )}
      >
        {icon}
        <input
          id={inputId}
          placeholder=" "
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${inputId}-error` : undefined}
          className="peer h-full min-w-0 flex-1 bg-transparent outline-none disabled:opacity-45"
          {...props}
        />
        <label
          htmlFor={inputId}
          className={cn(
            "text-muted pointer-events-none absolute top-0 left-2 -translate-y-1/2 bg-[var(--field-bg,var(--color-surface))] px-1 text-xs transition-all",
            "peer-placeholder-shown:text-ui peer-placeholder-shown:top-1/2 peer-focus:top-0 peer-focus:text-xs",
            Boolean(icon) && "peer-placeholder-shown:left-9 peer-focus:left-2",
          )}
        >
          {label}
        </label>
        {trailing}
        {help && <Help text={help} />}
      </div>
      {error && (
        <div id={`${inputId}-error`} className="text-danger mt-1 px-3 text-xs">
          {error}
        </div>
      )}
    </div>
  );
}
