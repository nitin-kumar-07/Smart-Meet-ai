"use server";

import { auth } from "./auth";
import { db } from "@/db";
import { subscriptions } from "@/db/schema";
import { eq } from "drizzle-orm";

export async function getCurrentSession() {
  return auth.getSession();
}

export async function requireSession() {
  const session = await getCurrentSession();
  if (!session) throw new Error("Unauthorized");
  return session;
}

export async function getCurrentUserWithSubscription() {
  const session = await requireSession();
  const [sub] = await db
    .select()
    .from(subscriptions)
    .where(eq(subscriptions.userId, session.user.id))
    .limit(1);

  return { session, subscription: sub ?? null };
}

export function isPremium(
  subscription: { status: string } | null | undefined,
  role: string
) {
  if (role === "admin") return true;
  if (!subscription) return false;
  return subscription.status === "active";
}

