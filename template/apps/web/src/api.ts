import { treaty } from "@elysiajs/eden";
import type { App } from "@app/server";

export const { api } = treaty<App>(location.origin);
