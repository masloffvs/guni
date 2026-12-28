import { useEffect, useId, useRef, type ReactNode } from "react";
import { Icon } from "../atoms/Icon";
import { IconButton } from "../atoms/IconButton";
import { cn } from "../lib/cn";
import { useMessages } from "../i18n";

interface Props {
  open: boolean;
  onClose: () => void;
  title: string;
  /** Stays at the bottom while the content scrolls: the primary button first */
  footer?: ReactNode;
  /** 48rem instead of 36rem */
  wide?: boolean;
  children: ReactNode;
}

/**
 * Sheet that slides in from the right over a scrim, for a task that keeps the page in sight.
 * Built on the native dialog like `Dialog`: focus trap, Esc and the backdrop come from the browser.
 */
export function Drawer({ open, onClose, title, footer, wide, children }: Props) {
  const t = useMessages();
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (open && !el.open) {
      el.showModal();
      el.querySelector<HTMLElement>("[data-autofocus]")?.focus();
    }
    if (!open && el.open) el.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      onClose={onClose}
      onPointerDown={(e) => e.target === e.currentTarget && onClose()}
      className={cn(
        "bg-surface text-ink shadow-popup fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none max-w-full border-0 p-0 [--field-bg:var(--color-surface)] backdrop:bg-black/35",
        "transition-transform duration-200 ease-out motion-reduce:transition-none starting:open:translate-x-full",
        wide ? "w-[48rem]" : "w-[36rem]",
      )}
    >
      {open && (
        <div className="flex h-full flex-col">
          <header className="flex items-center gap-2 pt-3 pr-3 pb-2 pl-6">
            <h2 id={titleId} className="flex-1 text-lg">
              {title}
            </h2>
            <IconButton icon={<Icon name="close" />} label={t.close} onClick={onClose} />
          </header>
          <div className="min-h-0 flex-1 overflow-auto px-6 py-2">{children}</div>
          {footer && <footer className="border-line flex gap-2 border-t px-6 py-3">{footer}</footer>}
        </div>
      )}
    </dialog>
  );
}
