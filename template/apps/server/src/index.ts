import { migrate } from "drizzle-orm/postgres-js/migrator";
import { app } from "./app";
import { db } from "./db";

await migrate(db, { migrationsFolder: "./drizzle" });

app.listen({
  hostname: process.env.API_HOST ?? "127.0.0.1",
  port: Number(process.env.API_PORT ?? 3001),
});

console.log("API", app.server?.url.href);
