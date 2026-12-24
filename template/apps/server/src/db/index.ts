import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "./schema";

const url = process.env.DATABASE_URL;
if (!url) throw new Error("Не задан DATABASE_URL");

// Без onnotice каждый старт печатает «already exists» от мигратора
const client = postgres(url, { onnotice: () => {} });

export const db = drizzle(client, { schema, casing: "snake_case" });
