import { inngestClient } from "../client";
import { db } from "@/db";
import { aiTranscripts, aiInsights } from "@/db/schema";
import { eq } from "drizzle-orm";
import { createInsightsForTranscript } from "@/lib/openai";

export const meetingInsightsFunction = inngestClient.createFunction(
  { id: "meeting-insights" },
  { event: "meeting/summary_created" },
  async ({ event, step }) => {
    const meetingId = event.data.meetingId as string;

    const [transcript] = await db
      .select()
      .from(aiTranscripts)
      .where(eq(aiTranscripts.meetingId, meetingId))
      .limit(1);

    if (!transcript) return { status: "no_transcript" };

    const insights = await step.run("generate-insights", async () =>
      createInsightsForTranscript(transcript.text)
    );

    if (insights.length) {
      await db.insert(aiInsights).values(
        insights.map((insight) => ({
          meetingId,
          type: insight.type,
          content: insight.content,
          metadata: insight.metadata ?? {}
        }))
      );
    }

    return { status: "ok" };
  }
);

