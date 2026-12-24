import { desc, eq } from "drizzle-orm";
import { Elysia, status, t } from "elysia";
import { db } from "../db";
import { tasks } from "../db/schema";

const params = t.Object({ id: t.String({ format: "uuid" }) });

export const taskRoutes = new Elysia({ prefix: "/tasks" })
  .get("/", () => db.select().from(tasks).orderBy(desc(tasks.createdAt)))
  .post(
    "/",
    async ({ body }) => {
      const [task] = await db.insert(tasks).values(body).returning();
      return task!;
    },
    { body: t.Object({ title: t.String({ minLength: 1, maxLength: 200 }) }) },
  )
  .patch(
    "/:id",
    async ({ params, body }) => {
      const [task] = await db.update(tasks).set(body).where(eq(tasks.id, params.id)).returning();
      return task ?? status(404, "Задача не найдена");
    },
    { params, body: t.Object({ done: t.Boolean() }) },
  )
  .delete(
    "/:id",
    async ({ params }) => {
      const [task] = await db.delete(tasks).where(eq(tasks.id, params.id)).returning();
      return task ?? status(404, "Задача не найдена");
    },
    { params },
  );
