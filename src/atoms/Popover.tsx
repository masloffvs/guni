import { useEffect, useId, useRef, useState, type ComponentProps, type ReactNode } from "react";
import { cn } from "../lib/cn";

export type TriggerProps = Pick<ComponentProps<"button">, "ref" | "popoverTarget" | "aria-expanded">;

interface Props {
  trigger: (props: TriggerProps) => ReactNode;
  children: (close: () => void) => ReactNode;
  align?: "start" | "end";
  onOpen?: (panel: HTMLDivElement) => void;
  className?: string;
}

/**
 * Popup panel on the native popover: the browser handles the top layer and closing
 * on Esc or an outside click. This component only positions it next to the button.
 */
export function Popover({ trigger, children, align = "start", onOpen, className }: Props) {
  const id = useId();
  const button = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);

  const place = () => {
    const anchor = button.current?.getBoundingClientRect();
    const el = panel.current;
    if (!anchor || !el) return;
    el.style.minWidth = `${anchor.width}px`;
    const { offsetWidth: width, offsetHeight: height } = el;
    const left = align === "end" ? anchor.right - width : anchor.left;
    const below = anchor.bottom + 4;
    const top = below + height > innerHeight - 8 && anchor.top - height - 4 > 8 ? anchor.top - height - 4 : below;
    el.style.left = `${Math.max(8, Math.min(left, innerWidth - width - 8))}px`;
    el.style.top = `${top}px`;
  };

  useEffect(() => {
    if (!open) return;
    place();
    if (panel.current) onOpen?.(panel.current);
    addEventListener("resize", place);
    addEventListener("scroll", place, true);
    return () => {
      removeEventListener("resize", place);
      removeEventListener("scroll", place, true);
    };
    // Only the moment of opening matters: place and onOpen are new on every render
    // oxlint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  return (
    <>
      {trigger({ ref: button, popoverTarget: id, "aria-expanded": open })}
      <div
        ref={panel}
        id={id}
        popover="auto"
        onToggle={(e) => setOpen(e.newState === "open")}
        className={cn("bg-frame text-ink shadow-popup fixed inset-auto m-0 max-h-[min(24rem,80vh)] overflow-auto rounded-xl border-0 p-0 transition-opacity duration-100 motion-reduce:transition-none starting:open:opacity-0", className)}
      >
        {
          // The ref is read only when close is called, not during render
          // oxlint-disable-next-line react/refs
          open && children(() => panel.current?.hidePopover())
        }
      </div>
    </>
  );
}
