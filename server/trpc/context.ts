import type { CreateNextContextOptions } from "@trpc/server/adapters/next";
import { auth } from "@/lib/auth";
import { db } from "@/db";

export async function createContext(opts: CreateNextContextOptions) {
  const session = await auth.getSession({ headers: opts.req.headers });
  return {
    session,
    db
  };
}

export type Context = Awaited<ReturnType<typeof createContext>>;

