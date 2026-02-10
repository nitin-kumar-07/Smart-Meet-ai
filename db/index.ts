import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "./schema";

const queryClient = postgres(process.env.DATABASE_URL!, {
  max: 5,
  ssl: "require"
});

export const db = drizzle(queryClient, { schema });
export type DbClient = typeof db;

