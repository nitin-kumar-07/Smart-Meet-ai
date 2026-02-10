import { db } from "@/db";
import { usageLimits } from "@/db/schema";
import { and, eq, sql } from "drizzle-orm";

export type UsageAction = "host_meeting";

export async function ensureWithinUsageLimits(
  userId: string,
  action: UsageAction
) {
  const now = new Date();
  const [row] = await db
    .select()
    .from(usageLimits)
    .where(
      and(
        eq(usageLimits.userId, userId),
        sql`${usageLimits.periodStart} <= ${now} AND ${usageLimits.periodEnd} >= ${now}`
      )
    )
    .limit(1);

  const limits =
    row ??
    (await (async () => {
      const start = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 1));
      const end = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() + 1, 1));
      const [created] = await db
        .insert(usageLimits)
        .values({
          userId,
          periodStart: start,
          periodEnd: end,
          aiMinutesLimit: 60,
          meetingsLimit: 30
        })
        .returning();
      return created;
    })());

  if (action === "host_meeting") {
    if (limits.meetingsHosted >= limits.meetingsLimit) {
      throw new Error("Meeting hosting limit reached for this period.");
    }
    await db
      .update(usageLimits)
      .set({ meetingsHosted: limits.meetingsHosted + 1 })
      .where(eq(usageLimits.id, limits.id));
  }
}

