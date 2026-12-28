import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";
import { Icon, type IconName } from "../atoms/Icon";
import { useMessages } from "../i18n";
import { ThemeSwitch } from "../molecules/ThemeSwitch";
import { NavDrawer } from "../organisms/NavDrawer";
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

/** A product area: the side menu shows its pages, the hamburger menu lists all areas */
export interface ShellSection {
  id: string;
  label: string;
  icon: IconName;
  pages: (Omit<ShellPage, "icon"> & { icon: IconName })[];
  /** Draw a divider before the area in the hamburger menu */
  separated?: boolean;
}

interface Props {
  /** Project name in the top bar */
  name: string;
  /** Pages in the side menu. The current one is highlighted, together with its nested pages. */
  nav?: ShellPage[];
  /**
   * Two levels instead of `nav`: the hamburger opens all areas with flyouts of their pages,
   * the side menu shows only the pages of the current area.
   */
  sections?: ShellSection[];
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
  /** Offers and announcements above the top bar, usually `OfferBar` */
  banner?: ReactNode;
  /** Panel right of the page, usually `SidePanel` with a tutorial */
  aside?: ReactNode;
  children: ReactNode;
}

const isActive = (href: string, path: string) => path === href || (href !== "/" && path.startsWith(`${href}/`));

/** Marks the current page. When several addresses match, the most specific one wins: `/ads/market` over `/ads`. */
function highlight<T extends ShellPage>(pages: T[], path: string) {
  const strip = (href: string) => href.replace(/^#/, "");
  const best = pages.filter((p) => p.active === undefined && isActive(strip(p.href), strip(path))).sort((a, b) => b.href.length - a.href.length)[0];
  return (page: T) => page.active ?? page === best;
}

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
export function AppShell({ name, nav = [], sections, path, navigate, navTitle, navIcon = "dashboard", start, search, actions, navFooter, banner, aside, children }: Props) {
  const t = useMessages();
  const root = useRef<HTMLDivElement>(null);
  const [drawer, setDrawer] = useState(false);
  const all = sections ? sections.flatMap((s) => s.pages) : nav;
  const current = highlight(all, path);
  const section = sections && (sections.find((s) => s.pages.some(current)) ?? sections[0]);
  const icon = (page: ShellPage) => <Icon name={page.icon} className="size-[18px]" />;

  // "." opens the menu, as in Google Cloud Console
  useEffect(() => {
    if (!sections) return;
    const key = (e: KeyboardEvent) => {
      const typing = (e.target as Element | null)?.closest?.("input, textarea, select, [contenteditable], dialog");
      if (e.key !== "." || e.ctrlKey || e.metaKey || e.altKey || typing) return;
      e.preventDefault();
      setDrawer(true);
    };
    addEventListener("keydown", key);
    return () => removeEventListener("keydown", key);
  }, [sections]);

  // The page scrolls inside <main>, so the browser does not reset it on navigation
  useEffect(() => {
    setDrawer(false);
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
        banner={banner}
        aside={aside}
        header={(toggle) => (
          <TopBar
            brand={name}
            onToggleNav={sections ? () => setDrawer(true) : toggle}
            menuLabel={sections ? t.navigationMenu : undefined}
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
            title={section?.label ?? navTitle ?? t.menu}
            icon={<Icon name={section?.icon ?? navIcon} />}
            items={(section?.pages ?? nav).map((page) => ({ ...page, icon: icon(page), active: current(page) }))}
            collapsed={collapsed}
            onToggle={toggle}
            footer={navFooter}
          />
        )}
      >
        {children}
      </ConsoleLayout>
      {sections && (
        <NavDrawer
          open={drawer}
          onClose={() => setDrawer(false)}
          brand={name}
          sections={sections.map((s) => ({ ...s, icon: <Icon name={s.icon} className="size-5" />, pages: s.pages.map((page) => ({ ...page, active: current(page) })) }))}
        />
      )}
    </div>
  );
}
