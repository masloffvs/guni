import { sql } from "drizzle-orm";
import { Elysia } from "elysia";
import { db } from "./db";
import { taskRoutes } from "./routes/tasks";

export const app = new Elysia({ prefix: "/api" })
  .get("/health", async () => {
    await db.execute(sql`select 1`);
    return { ok: true };
  })
  .use(taskRoutes);

/** Тип для Eden: по нему фронтенд знает все маршруты */
export type App = typeof app;
