import { AppShell, type ShellPage } from "console-ui";
import { Outlet, useLocation, useRouter } from "@tanstack/react-router";
import { useTexts } from "./i18n";

/** Project name in the top bar */
const name = "__NAME__";

/** Side menu. The page itself is registered in router.tsx */
function usePages(): ShellPage[] {
  const t = useTexts();
  return [
    { href: "/", label: t.tasks, icon: "table" },
    { href: "/settings", label: t.settings, icon: "settings" },
  ];
}

/** Top bar, menu and theme around every page. Links, active item and back/forward already work. */
export function Shell() {
  const router = useRouter();
  const { pathname } = useLocation();
  return (
    <AppShell name={name} nav={usePages()} path={pathname} navigate={(href) => router.history.push(href)}>
      <Outlet />
    </AppShell>
  );
}
