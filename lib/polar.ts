import { Polar } from "@polar-sh/sdk";
import { db } from "@/db";
import { subscriptions, users } from "@/db/schema";
import { eq } from "drizzle-orm";

const polar = new Polar({
  accessToken: process.env.POLAR_SECRET!
});

export async function getBillingPortalUrl(userId: string) {
  const [user] = await db
    .select()
    .from(users)
    .where(eq(users.id, userId))
    .limit(1);

  if (!user) throw new Error("User not found");

  const session = await polar.billing.createPortalSession({
    customerExternalId: user.id,
    successUrl: `${process.env.NEXT_PUBLIC_APP_URL}/account/billing`
  });

  return session.url!;
}

export async function syncSubscriptionFromPolar(event: any) {
  const data = event.data?.object;
  if (!data) return;

  const userId = data.customer_external_id as string;
  const externalId = data.id as string;

  await db
    .insert(subscriptions)
    .values({
      userId,
      externalId,
      provider: "polar",
      planId: data.product_id,
      status: data.status,
      currentPeriodEnd: data.current_period_end
        ? new Date(data.current_period_end)
        : null,
      cancelAtPeriodEnd: data.cancel_at_period_end ?? false
    })
    .onConflictDoUpdate({
      target: subscriptions.externalId,
      set: {
        status: data.status,
        planId: data.product_id,
        currentPeriodEnd: data.current_period_end
          ? new Date(data.current_period_end)
          : null,
        cancelAtPeriodEnd: data.cancel_at_period_end ?? false
      }
    });
}

