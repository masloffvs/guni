import { useEffect, useId, useRef, type ReactNode } from "react";

interface Props {
  open: boolean;
  onClose: () => void;
  title: string;
  /** Buttons to the right of the title */
  actions?: ReactNode;
  footer?: ReactNode;
  children: ReactNode;
}

/** Modal on the native dialog: the browser handles the focus trap and Esc. The field with data-autofocus gets focus on open. */
export function Dialog({ open, onClose, title, actions, footer, children }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (open && !el.open) {
      el.showModal();
      // React does not set the autofocus attribute, and focus is not accepted before showModal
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
      className="bg-subtle text-ink shadow-popup m-auto max-h-[85vh] w-[min(48rem,calc(100vw-2rem))] rounded-2xl p-0 transition-[opacity,scale] duration-150 motion-reduce:transition-none starting:open:scale-95 starting:open:opacity-0 [--field-bg:var(--color-subtle)] backdrop:bg-black/35"
    >
      {open && (
        <div className="flex max-h-[85vh] flex-col">
          <header className="flex items-center gap-2 px-6 pt-4 pb-3">
            <h2 id={titleId} className="flex-1 text-lg">
              {title}
            </h2>
            {actions}
          </header>
          <div className="min-h-0 overflow-auto px-6 pt-2">{children}</div>
          {footer && <footer className="flex justify-end gap-2 p-3">{footer}</footer>}
        </div>
      )}
    </dialog>
  );
}
