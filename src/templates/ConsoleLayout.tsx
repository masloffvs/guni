import { useState, type ReactNode } from "react";

interface Props {
  header: (toggleNav: () => void) => ReactNode;
  nav: (collapsed: boolean, toggleNav: () => void) => ReactNode;
  children: ReactNode;
}

export function ConsoleLayout({ header, nav, children }: Props) {
  const [collapsed, setCollapsed] = useState(false);
  const toggle = () => setCollapsed((v) => !v);
  return (
    <div className="flex h-dvh flex-col overflow-hidden">
      {header(toggle)}
      <div className="flex min-h-0 flex-1">
        {nav(collapsed, toggle)}
        <main className="bg-surface flex min-w-0 flex-1 flex-col overflow-auto rounded-tl-2xl pb-4 [&>*]:shrink-0">{children}</main>
      </div>
    </div>
  );
}
