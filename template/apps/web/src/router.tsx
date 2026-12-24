import { createRootRoute, createRoute, createRouter } from "@tanstack/react-router";
import { NotFoundPage } from "./pages/NotFoundPage";
import { SettingsPage } from "./pages/SettingsPage";
import { TasksPage } from "./pages/TasksPage";
import { Shell } from "./shell";

const root = createRootRoute({ component: Shell, notFoundComponent: NotFoundPage });

/** New page: add a route here and a menu item in shell.tsx */
const routes = [
  createRoute({ getParentRoute: () => root, path: "/", component: TasksPage }),
  createRoute({ getParentRoute: () => root, path: "/settings", component: SettingsPage }),
];

export const router = createRouter({ routeTree: root.addChildren(routes) });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}
