import type { ReactNode } from "react";
import { Icon } from "../atoms/Icon";

/** Фишка активного фильтра с кнопкой снятия. */
export function Chip({ children, onRemove, removeLabel = "Убрать" }: { children: ReactNode; onRemove?: () => void; removeLabel?: string }) {
  return (
    <span className="bg-primary-soft text-primary-hover inline-flex h-6 items-center gap-1 rounded-full px-2.5 font-medium whitespace-nowrap">
      {children}
      {onRemove && (
        <button type="button" onClick={onRemove} aria-label={removeLabel} className="hover:bg-surface -mr-1.5 grid size-4 cursor-pointer place-items-center rounded-full">
          <Icon name="close" className="size-3.5" />
        </button>
      )}
    </span>
  );
}
