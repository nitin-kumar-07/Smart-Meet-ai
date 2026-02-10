import { serve } from "@inngest/inngest-nextjs";
import { inngestClient } from "@/inngest/client";
import { meetingTranscriptFunction } from "@/inngest/functions/meeting-transcript";
import { meetingSummaryFunction } from "@/inngest/functions/meeting-summary";
import { meetingInsightsFunction } from "@/inngest/functions/meeting-ai-insights";

export const { GET, POST, PUT } = serve({
  client: inngestClient,
  functions: [
    meetingTranscriptFunction,
    meetingSummaryFunction,
    meetingInsightsFunction
  ]
});

