import OpenAI from "openai";

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY!
});

export async function createTranscriptionForMeeting(params: {
  meetingId: string;
}): Promise<string> {
  // TODO: integrate with real meeting recordings
  return `Transcript for meeting ${params.meetingId} (placeholder)`;
}

export async function createSummaryForTranscript(text: string): Promise<{
  summary: string;
  actionItems: { title: string; owner?: string; dueDate?: string }[];
}> {
  const resp = await client.chat.completions.create({
    model: "gpt-4.1-mini",
    messages: [
      {
        role: "system",
        content:
          "You summarize meetings and extract action items in JSON with keys 'summary' and 'actionItems'."
      },
      {
        role: "user",
        content: text
      }
    ],
    response_format: { type: "json_object" }
  });

  const content = resp.choices[0]?.message?.content ?? "{}";
  const parsed = JSON.parse(content) as {
    summary: string;
    actionItems?: { title: string; owner?: string; dueDate?: string }[];
  };

  return {
    summary: parsed.summary,
    actionItems: parsed.actionItems ?? []
  };
}

export async function createInsightsForTranscript(
  text: string
): Promise<
  { type: string; content: string; metadata?: Record<string, unknown> }[]
> {
  const resp = await client.chat.completions.create({
    model: "gpt-4.1-mini",
    messages: [
      {
        role: "system",
        content:
          "Extract key insights, decisions, risks and topics from the meeting as JSON with key 'insights'."
      },
      {
        role: "user",
        content: text
      }
    ],
    response_format: { type: "json_object" }
  });

  const parsed = JSON.parse(resp.choices[0]?.message?.content ?? "{}") as {
    insights?: {
      type: string;
      content: string;
      metadata?: Record<string, unknown>;
    }[];
  };

  return parsed.insights ?? [];
}

