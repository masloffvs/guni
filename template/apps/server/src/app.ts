import { sql } from "drizzle-orm";
import { Elysia } from "elysia";
import { hostname } from "node:os";
import { db } from "./db";
import { primeRoutes } from "./routes/primes";
import { taskRoutes } from "./routes/tasks";

export const app = new Elysia({ prefix: "/api" })
  .get("/health", async () => {
    await db.execute(sql`select 1`);
    // instance shows which replica answered
    return { ok: true, instance: hostname() };
  })
  .use(taskRoutes)
  .use(primeRoutes);

/** Type for Eden: this is how the web app knows every route */
export type App = typeof app;
