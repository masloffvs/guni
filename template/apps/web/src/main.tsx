import { RouterProvider } from "@tanstack/react-router";
import { createRoot } from "react-dom/client";
import { LanguageProvider } from "./i18n";
import { router } from "./router";

createRoot(document.getElementById("root")!).render(
  <LanguageProvider>
    <RouterProvider router={router} />
  </LanguageProvider>,
);
