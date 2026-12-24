import { motion } from "motion/react";
import type { ReactNode } from "react";
import { cn } from "../lib/cn";

export interface NavEntry {
  href: string;
  label: string;
  icon: ReactNode;
  active?: boolean;
}

export function NavItem({ href, icon, label, active, collapsed }: NavEntry & { collapsed?: boolean }) {
  return (
    <a
      href={href}
      title={collapsed ? label : undefined}
      aria-label={label}
      aria-current={active ? "page" : undefined}
      className={cn(
        "relative isolate mr-2 flex h-8 shrink-0 items-center gap-3 rounded-r-lg pr-2 pl-4",
        active ? "font-medium" : "hover:bg-hover",
      )}
    >
      {active && <motion.span layoutId="active" layoutDependency={href} aria-hidden="true" className="border-ink bg-primary-soft absolute inset-0 -z-10 rounded-r-lg border-l-4" />}
      {icon}
      {!collapsed && <span className="truncate max-sm:hidden">{label}</span>}
    </a>
  );
}
