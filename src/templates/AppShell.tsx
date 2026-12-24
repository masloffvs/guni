import { useEffect, useRef, type MouseEvent, type ReactNode } from "react";
import { Icon, type IconName } from "../atoms/Icon";
import { useMessages } from "../i18n";
import { ThemeSwitch } from "../molecules/ThemeSwitch";
import { SideNav } from "../organisms/SideNav";
import { TopBar } from "../organisms/TopBar";
import { ConsoleLayout } from "./ConsoleLayout";

export interface ShellPage {
  href: string;
  label: string;
  icon: IconName;
  /** Overrides the highlight computed from `path` */
  active?: boolean;
}

interface Props {
  /** Project name in the top bar */
  name: string;
  /** Pages in the side menu. The current one is highlighted, together with its nested pages. */
  nav: ShellPage[];
  /** Current path from your router, such as `/tasks`, or `#/tasks` with a hash router */
  path: string;
  /** Opens a page in your router. Receives path, query and hash of any internal link clicked inside the shell. Not needed for a hash router. */
  navigate?: (href: string) => void;
  /** Heading above the side menu */
  navTitle?: string;
  /** Icon next to the heading */
  navIcon?: IconName;
  /** After the project name, such as a Select */
  start?: ReactNode;
  /** Center of the top bar, usually GlobalSearch */
  search?: ReactNode;
  /** Right side of the top bar, before the theme switch */
  actions?: ReactNode;
  navFooter?: ReactNode;
  children: ReactNode;
}

const isActive = (href: string, path: string) => path === href || (href !== "/" && path.startsWith(`${href}/`));

/** Link to another page of this app that the router should open; undefined when the browser should handle the click. */
function internalHref(e: MouseEvent) {
  if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  const link = (e.target as Element).closest<HTMLAnchorElement>("a[href]");
  if (!link || link.origin !== location.origin) return;
  if ((link.target && link.target !== "_self") || link.hasAttribute("download") || link.relList.contains("external")) return;
  if (link.hash && link.pathname === location.pathname && link.search === location.search) return;
  return link.pathname + link.search + link.hash;
}

/**
 * Ready-made app frame: top bar, side menu, theme switch and navigation. Works with any router:
 * plain `<a href>` links inside open without a page reload. Mark links to files or the API with `rel="external"`.
 */
export function AppShell({ name, nav, path, navigate, navTitle, navIcon = "dashboard", start, search, actions, navFooter, children }: Props) {
  const t = useMessages();
  const root = useRef<HTMLDivElement>(null);

  // The page scrolls inside <main>, so the browser does not reset it on navigation
  useEffect(() => {
    root.current?.querySelector("main")?.scrollTo(0, 0);
  }, [path]);

  const open = (e: MouseEvent) => {
    if (!navigate) return;
    const href = internalHref(e);
    if (href === undefined) return;
    e.preventDefault();
    navigate(href);
  };

  return (
    <div ref={root} onClick={open} className="contents [&_main>*]:transition-opacity [&_main>*]:duration-200 [&_main>*]:motion-reduce:transition-none [&_main>*]:starting:opacity-0">
      <ConsoleLayout
        header={(toggle) => (
          <TopBar
            brand={name}
            onToggleNav={toggle}
            start={start}
            actions={
              <>
                {actions}
                <ThemeSwitch />
              </>
            }
          >
            {search}
          </TopBar>
        )}
        nav={(collapsed, toggle) => (
          <SideNav
            title={navTitle ?? t.menu}
            icon={<Icon name={navIcon} />}
            items={nav.map((page) => ({ ...page, icon: <Icon name={page.icon} className="size-[18px]" />, active: page.active ?? isActive(page.href, path) }))}
            collapsed={collapsed}
            onToggle={toggle}
            footer={navFooter}
          />
        )}
      >
        {children}
      </ConsoleLayout>
    </div>
  );
}
