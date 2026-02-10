"use client";

import { AiMessage } from "./AiMessage";
import { Button } from "@/components/ui/button";
import { trpc } from "@/lib/trpc-client";
import { useState } from "react";

type AiSidebarProps = {
  meetingId: string;
  aiData: {
    transcript: { text: string } | null;
    summary: { summary: string; actionItems: any[] } | null;
    insights: { id: string; type: string; content: string }[];
  } | null;
};

export function AiSidebar({ meetingId, aiData }: AiSidebarProps) {
  const utils = trpc.useUtils();
  const triggerPostAi = trpc.ai.triggerPostMeetingAi.useMutation({
    onSuccess: () => utils.ai.getMeetingAiData.invalidate({ meetingId })
  });

  const [isRequesting, setIsRequesting] = useState(false);

  async function handleGenerate() {
    setIsRequesting(true);
    try {
      await triggerPostAi.mutateAsync({ meetingId });
    } finally {
      setIsRequesting(false);
    }
  }

  return (
    <div className="flex h-full flex-col border-l">
      <div className="flex items-center justify-between border-b px-3 py-2">
        <h2 className="text-sm font-medium">AI assistant</h2>
        <Button
          size="sm"
          variant="outline"
          onClick={handleGenerate}
          disabled={isRequesting}
        >
          {isRequesting ? "Queuing..." : "Generate summary"}
        </Button>
      </div>
      <div className="flex-1 space-y-4 overflow-y-auto px-3 py-3 text-sm">
        {aiData?.summary && (
          <AiMessage label="Summary" body={aiData.summary.summary} />
        )}
        {aiData?.summary?.actionItems?.length ? (
          <div>
            <h3 className="mb-1 text-xs font-semibold uppercase text-muted-foreground">
              Action items
            </h3>
            <ul className="list-disc space-y-1 pl-4">
              {aiData.summary.actionItems.map((item, idx) => (
                <li key={idx}>{item.title}</li>
              ))}
            </ul>
          </div>
        ) : null}
        {aiData?.insights?.length ? (
          <div>
            <h3 className="mb-1 text-xs font-semibold uppercase text-muted-foreground">
              Insights
            </h3>
            <div className="space-y-2">
              {aiData.insights.map((insight) => (
                <AiMessage
                  key={insight.id}
                  label={insight.type}
                  body={insight.content}
                />
              ))}
            </div>
          </div>
        ) : null}
        {!aiData?.summary && !aiData?.transcript && (
          <p className="text-muted-foreground">
            No AI output yet. Click &quot;Generate summary&quot; after the
            meeting to process the transcript.
          </p>
        )}
      </div>
    </div>
  );
}

