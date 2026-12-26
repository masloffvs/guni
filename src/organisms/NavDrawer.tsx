import { Fragment, useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { Icon } from "../atoms/Icon";
import { IconButton } from "../atoms/IconButton";
import { cn } from "../lib/cn";
import { rove } from "../lib/rove";
import { useMessages } from "../i18n";

export interface DrawerPage {
  href: string;
  label: string;
  active?: boolean;
}

export interface DrawerSection {
  id: string;
  label: string;
  icon: ReactNode;
  pages: DrawerPage[];
  /** Draw a divider before the section */
  separated?: boolean;
}

interface Props {
  open: boolean;
  onClose: () => void;
  brand: ReactNode;
  sections: DrawerSection[];
}

const rows = "[data-section]";
// Touch screens have no hover: sections unfold inside the list instead of a flyout
const narrow = () => matchMedia("(max-width: 40rem), (hover: none)").matches;

/**
 * The console's main menu behind the hamburger button: all sections, each with a flyout of its pages.
 * Built on the native dialog, so Esc, the backdrop and the focus trap come from the browser.
 */
export function NavDrawer({ open, onClose, brand, sections }: Props) {
  const t = useMessages();
  const dialog = useRef<HTMLDialogElement>(null);
  const flyout = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState<{ id: string; top: number; left: number } | null>(null);
  const [unfolded, setUnfolded] = useState("");

  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    if (open && !el.open) {
      el.showModal();
      el.querySelector<HTMLElement>('[data-section][aria-current="true"]')?.focus();
    }
    if (!open && el.open) el.close();
    if (!open) setShown(null);
  }, [open]);

  // The flyout must stay on screen: a section at the bottom opens its pages upwards
  useEffect(() => {
    const el = flyout.current;
    if (el) el.style.top = `${Math.max(8, Math.min(shown!.top, innerHeight - el.offsetHeight - 8))}px`;
  }, [shown]);

  const show = (section: DrawerSection, row: HTMLElement) => {
    if (narrow()) return;
    const box = row.getBoundingClientRect();
    // offsetWidth, not the rectangle: the drawer may still be sliding in
    setShown(section.pages.length > 1 ? { id: section.id, top: box.top - 8, left: dialog.current!.offsetWidth + 4 } : null);
  };
  const step = (e: KeyboardEvent<HTMLElement>, section: DrawerSection) => {
    if (e.key !== "ArrowRight" || section.pages.length < 2) return;
    e.preventDefault();
    show(section, e.currentTarget);
    requestAnimationFrame(() => flyout.current?.querySelector<HTMLElement>("a")?.focus());
  };
  const current = shown && sections.find((s) => s.id === shown.id);

  return (
    <dialog
      ref={dialog}
      aria-label={t.navigationMenu}
      onClose={onClose}
      onPointerDown={(e) => e.target === e.currentTarget && onClose()}
      className="bg-frame text-ink shadow-popup fixed inset-y-0 left-0 m-0 h-dvh max-h-none w-72 max-w-[85vw] overflow-visible rounded-r-2xl border-0 p-0 transition-transform duration-200 ease-out motion-reduce:transition-none starting:open:-translate-x-full backdrop:bg-black/40"
    >
      {open && (
        <div className="flex h-full flex-col" onPointerLeave={(e) => e.pointerType === "mouse" && !flyout.current?.matches(":hover") && setShown(null)}>
          <header className="border-line flex h-14 shrink-0 items-center gap-3 border-b px-2">
            <IconButton icon={<Icon name="close" />} label={t.closeMenu} onClick={onClose} />
            <span className="truncate text-xl font-medium">{brand}</span>
          </header>
          <nav
            className="min-h-0 flex-1 overflow-y-auto py-2"
            onKeyDown={(e) => rove(e, rows)}
            onScroll={() => setShown(null)}
          >
            {sections.map((section) => {
              const active = section.pages.some((page) => page.active);
              const inside = unfolded === section.id;
              return (
                <Fragment key={section.id}>
                  {section.separated && <hr className="border-line my-2" />}
                  <a
                    data-section
                    href={section.pages[0]!.href}
                    aria-current={active || undefined}
                    aria-expanded={section.pages.length > 1 ? inside || shown?.id === section.id : undefined}
                    onPointerEnter={(e) => e.pointerType === "mouse" && show(section, e.currentTarget)}
                    onFocus={() => setShown((open) => (open?.id === section.id ? open : null))}
                    onKeyDown={(e) => step(e, section)}
                    onClick={(e) => {
                      if (section.pages.length < 2 || !narrow()) return onClose();
                      e.preventDefault();
                      setUnfolded(inside ? "" : section.id);
                    }}
                    className={cn(
                      "mr-3 flex h-10 items-center gap-4 rounded-r-full pr-3 pl-5",
                      active ? "bg-primary-soft font-medium" : "hover:bg-hover",
                      shown?.id === section.id && !active && "bg-hover",
                    )}
                  >
                    {section.icon}
                    <span className="min-w-0 flex-1 truncate">{section.label}</span>
                    {section.pages.length > 1 && <Icon name="chevron" className={cn("text-muted size-4 transition-transform", inside && "rotate-90")} />}
                  </a>
                  {inside && section.pages.map((page) => (
                    <a
                      key={page.href}
                      href={page.href}
                      aria-current={page.active ? "page" : undefined}
                      onClick={onClose}
                      className={cn("mr-3 flex h-9 items-center rounded-r-full pr-3 pl-14", page.active ? "text-primary font-medium" : "hover:bg-hover")}
                    >
                      {page.label}
                    </a>
                  ))}
                </Fragment>
              );
            })}
          </nav>
          {current && (
            <div
              ref={flyout}
              key={current.id}
              role="menu"
              aria-label={current.label}
              onKeyDown={(e) => {
                rove(e, '[role="menuitem"]');
                if (e.key === "ArrowLeft") dialog.current?.querySelector<HTMLElement>(`[data-section][href="${current.pages[0]!.href}"]`)?.focus();
              }}
              style={{ left: shown!.left, top: shown!.top }}
              className="bg-frame shadow-popup fixed max-h-[calc(100dvh-1rem)] w-64 overflow-y-auto rounded-xl py-2"
            >
              {current.pages.map((page) => (
                <a
                  key={page.href}
                  role="menuitem"
                  href={page.href}
                  aria-current={page.active ? "page" : undefined}
                  onClick={onClose}
                  className={cn("flex h-10 items-center px-6", page.active ? "text-primary bg-primary-soft font-medium" : "hover:bg-hover")}
                >
                  {page.label}
                </a>
              ))}
            </div>
          )}
        </div>
      )}
    </dialog>
  );
}
