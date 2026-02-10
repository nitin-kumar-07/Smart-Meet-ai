import { inngestClient } from "../client";
import { db } from "@/db";
import { meetings, aiTranscripts } from "@/db/schema";
import { eq } from "drizzle-orm";
import { createTranscriptionForMeeting } from "@/lib/openai";

export const meetingTranscriptFunction = inngestClient.createFunction(
  { id: "meeting-transcript" },
  { event: "meeting/completed" },
  async ({ event, step }) => {
    const meetingId = event.data.meetingId as string;

    const [meeting] = await db
      .select()
      .from(meetings)
      .where(eq(meetings.id, meetingId))
      .limit(1);

    if (!meeting) {
      return { status: "not_found" };
    }

    const transcriptText = await step.run("generate-transcript", async () => {
      return createTranscriptionForMeeting({ meetingId });
    });

    await db.insert(aiTranscripts).values({
      meetingId,
      text: transcriptText
    });

    await inngestClient.send({
      name: "meeting/transcript_created",
      data: { meetingId }
    });

    return { status: "ok" };
  }
);

