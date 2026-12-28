import { useState, type ReactNode } from "react";

interface Props {
  header: (toggleNav: () => void) => ReactNode;
  nav: (collapsed: boolean, toggleNav: () => void) => ReactNode;
  children: ReactNode;
  /** Above the top bar, usually `OfferBar` */
  banner?: ReactNode;
  /** Right of the page, usually `SidePanel` */
  aside?: ReactNode;
}

export function ConsoleLayout({ header, nav, children, banner, aside }: Props) {
  const [collapsed, setCollapsed] = useState(false);
  const toggle = () => setCollapsed((v) => !v);
  return (
    <div className="flex h-dvh flex-col overflow-hidden">
      {banner}
      {header(toggle)}
      <div className="flex min-h-0 flex-1">
        {nav(collapsed, toggle)}
        <main className="bg-surface flex min-w-0 flex-1 flex-col overflow-auto rounded-tl-2xl pb-4 has-[+aside]:rounded-tr-2xl [&>*]:shrink-0">{children}</main>
        {aside}
      </div>
    </div>
  );
}
