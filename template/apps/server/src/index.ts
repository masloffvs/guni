import { $bridge } from "@app/bridge";
import { app } from "./app";
import { applyMigrations } from "./db/migrate";

await applyMigrations();

// In the background: without Kafka only the routes that need workers fail
$bridge.connect().catch((error) => console.error("Bridge:", error.message));

app.listen({
  hostname: process.env.API_HOST ?? "127.0.0.1",
  port: Number(process.env.API_PORT ?? 3001),
});

console.log("API", app.server?.url.href);
