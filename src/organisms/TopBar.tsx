import type { ReactNode } from "react";
import { Icon } from "../atoms/Icon";
import { IconButton } from "../atoms/IconButton";

interface Props {
  brand: ReactNode;
  onToggleNav: () => void;
  menuLabel?: string;
  /** Elements after the brand, such as a Picker */
  start?: ReactNode;
  /** Center of the top bar, usually GlobalSearch */
  children?: ReactNode;
  actions?: ReactNode;
}

export function TopBar({ brand, onToggleNav, menuLabel = "Menu", start, children, actions }: Props) {
  return (
    <header className="flex h-12 shrink-0 items-center gap-3 px-2">
      <IconButton icon={<Icon name="menu" />} label={menuLabel} onClick={onToggleNav} />
      <span className="text-lg font-medium whitespace-nowrap max-md:hidden">{brand}</span>
      <div className="max-sm:hidden">{start}</div>
      <div className="flex min-w-0 flex-1 justify-center">{children}</div>
      {actions}
    </header>
  );
}
