import { router, protectedProcedure } from "../router";
import { z } from "zod";
import { db } from "@/db";
import { aiTranscripts, aiSummaries, aiInsights } from "@/db/schema";
import { eq } from "drizzle-orm";
import { inngestClient } from "@/inngest/client";

export const aiRouter = router({
  getMeetingAiData: protectedProcedure
    .input(z.object({ meetingId: z.string().uuid() }))
    .query(async ({ input }) => {
      const [transcript] = await db
        .select()
        .from(aiTranscripts)
        .where(eq(aiTranscripts.meetingId, input.meetingId))
        .limit(1);
      const [summary] = await db
        .select()
        .from(aiSummaries)
        .where(eq(aiSummaries.meetingId, input.meetingId))
        .limit(1);
      const insights = await db
        .select()
        .from(aiInsights)
        .where(eq(aiInsights.meetingId, input.meetingId));

      return { transcript, summary, insights };
    }),

  triggerPostMeetingAi: protectedProcedure
    .input(z.object({ meetingId: z.string().uuid() }))
    .mutation(async ({ input }) => {
      await inngestClient.send({
        name: "meeting/completed",
        data: {
          meetingId: input.meetingId
        }
      });
      return { queued: true };
    })
});

