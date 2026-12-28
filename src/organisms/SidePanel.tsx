import type { ReactNode } from "react";
import { Icon, type IconName } from "../atoms/Icon";
import { IconButton } from "../atoms/IconButton";
import { useStored } from "../lib/useStored";
import { useMessages } from "../i18n";
import { ResizeHandle } from "../molecules/ResizeHandle";

interface Props {
  open: boolean;
  onClose: () => void;
  title: string;
  /** Small caption above the title, such as "Learn" */
  overline?: string;
  icon?: IconName;
  /** Buttons before the close button */
  actions?: ReactNode;
  /** Remembers the width chosen by dragging */
  storageKey?: string;
  defaultWidth?: number;
  children: ReactNode;
}

/**
 * Panel docked to the right of the page, for tutorials and help: the page stays usable and shrinks beside it.
 * Give it to `AppShell` as `aside`. Drag the left border to change the width. On phones it covers the page.
 */
export function SidePanel({ open, onClose, title, overline, icon, actions, storageKey, defaultWidth = 360, children }: Props) {
  const t = useMessages();
  const [width, setWidth] = useStored(storageKey, defaultWidth);
  if (!open) return null;

  return (
    <aside
      aria-label={title}
      onKeyDown={(e) => e.key === "Escape" && !e.defaultPrevented && onClose()}
      style={{ width }}
      className="bg-surface max-md:shadow-popup flex min-h-0 shrink-0 transition-[opacity,translate] duration-150 motion-reduce:transition-none max-md:fixed max-md:inset-y-0 max-md:right-0 max-md:z-30 max-md:w-[min(100vw,24rem)]! md:max-w-[60vw] starting:translate-x-4 starting:opacity-0"
    >
      <ResizeHandle label={t.resize} value={width} min={280} max={720} reverse onChange={setWidth} onReset={() => setWidth(defaultWidth)} className="max-md:hidden" />
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="border-line flex items-center gap-3 border-b py-2 pr-2 pl-3">
          {icon && <Icon name={icon} className="text-muted size-6 shrink-0" />}
          <div className="min-w-0 flex-1">
            {overline && <p className="text-muted truncate text-xs tracking-wide uppercase">{overline}</p>}
            <h2 className="truncate text-sm font-medium">{title}</h2>
          </div>
          {actions}
          <IconButton icon={<Icon name="close" />} label={t.close} onClick={onClose} />
        </header>
        <div className="min-h-0 flex-1 overflow-auto px-4 py-4">{children}</div>
      </div>
    </aside>
  );
}
