import { inngestClient } from "../client";
import { db } from "@/db";
import { aiTranscripts, aiSummaries } from "@/db/schema";
import { eq } from "drizzle-orm";
import { createSummaryForTranscript } from "@/lib/openai";

export const meetingSummaryFunction = inngestClient.createFunction(
  { id: "meeting-summary" },
  { event: "meeting/transcript_created" },
  async ({ event, step }) => {
    const meetingId = event.data.meetingId as string;

    const [transcript] = await db
      .select()
      .from(aiTranscripts)
      .where(eq(aiTranscripts.meetingId, meetingId))
      .limit(1);

    if (!transcript) return { status: "no_transcript" };

    const { summary, actionItems } = await step.run(
      "generate-summary",
      async () => createSummaryForTranscript(transcript.text)
    );

    await db.insert(aiSummaries).values({
      meetingId,
      summary,
      actionItems
    });

    await inngestClient.send({
      name: "meeting/summary_created",
      data: { meetingId }
    });

    return { status: "ok" };
  }
);

