import { router, protectedProcedure } from "../router";
import { db } from "@/db";
import { subscriptions } from "@/db/schema";
import { eq } from "drizzle-orm";
import { getBillingPortalUrl } from "@/lib/polar";

export const billingRouter = router({
  getSubscription: protectedProcedure.query(async ({ ctx }) => {
    const [sub] = await db
      .select()
      .from(subscriptions)
      .where(eq(subscriptions.userId, ctx.session.user.id))
      .limit(1);
    return sub ?? null;
  }),

  getBillingPortalUrl: protectedProcedure.mutation(async ({ ctx }) => {
    const url = await getBillingPortalUrl(ctx.session.user.id);
    return { url };
  })
});

