import { Icon } from "../atoms/Icon";

export function SortHeader({ label, direction, onClick }: { label: string; direction?: 1 | -1; onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} className="inline-flex cursor-pointer items-center gap-1">
      {label}
      {direction && <Icon name={direction === 1 ? "arrowUp" : "arrowDown"} className="size-4" />}
    </button>
  );
}
