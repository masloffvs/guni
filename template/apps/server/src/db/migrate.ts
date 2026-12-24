import { drizzle } from "drizzle-orm/postgres-js";
import { migrate } from "drizzle-orm/postgres-js/migrator";
import postgres from "postgres";

/** Applies migrations. Replicas start together, so the first one takes the lock and the rest wait for it. */
export async function applyMigrations() {
  // The lock belongs to a connection, hence a separate single one; closing it releases the lock
  const client = postgres(process.env.DATABASE_URL!, { max: 1, onnotice: () => {} });
  try {
    await client`select pg_advisory_lock(hashtext('migrations'))`;
    await migrate(drizzle(client), { migrationsFolder: process.env.MIGRATIONS_DIR ?? "./drizzle" });
  } finally {
    await client.end();
  }
}
