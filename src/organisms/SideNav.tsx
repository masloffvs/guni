import { LayoutGroup, MotionConfig } from "motion/react";
import { useId, type ReactNode } from "react";
import { Icon } from "../atoms/Icon";
import { IconButton } from "../atoms/IconButton";
import { NavItem, type NavEntry } from "../molecules/NavItem";
import { cn } from "../lib/cn";
import { useMessages } from "../i18n";

interface Props {
  title: string;
  icon: ReactNode;
  items: NavEntry[];
  collapsed: boolean;
  onToggle: () => void;
  footer?: ReactNode;
  expandLabel?: string;
  collapseLabel?: string;
}

export function SideNav({ title, icon, items, collapsed, onToggle, footer, expandLabel, collapseLabel }: Props) {
  const t = useMessages();
  const id = useId();
  return (
    <nav aria-label={title} className={cn("flex shrink-0 flex-col gap-0.5 overflow-y-auto pb-2 max-sm:w-12", collapsed ? "w-12" : "w-52")}>
      <div className="flex h-12 shrink-0 items-center gap-2 pr-2 pl-4">
        {!collapsed && (
          <div className="flex min-w-0 flex-1 items-center gap-2.5 max-sm:hidden">
            {icon}
            <span className="truncate text-[1.0625rem]">{title}</span>
          </div>
        )}
        <IconButton icon={<Icon name={collapsed ? "panelOpen" : "panelClose"} />} label={collapsed ? (expandLabel ?? t.expandMenu) : (collapseLabel ?? t.collapseMenu)} onClick={onToggle} className="max-sm:hidden" />
      </div>
      {/* The highlight slides to the active item */}
      <MotionConfig reducedMotion="user" transition={{ type: "spring", duration: 0.35, bounce: 0.15 }}>
        <LayoutGroup id={id}>
          {items.map((item) => (
            <NavItem key={item.href} {...item} collapsed={collapsed} />
          ))}
        </LayoutGroup>
      </MotionConfig>
      {!collapsed && footer && <div className="text-muted mt-auto px-4 text-xs max-sm:hidden">{footer}</div>}
    </nav>
  );
}
