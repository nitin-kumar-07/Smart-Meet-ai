"use client";

import { useParams } from "next/navigation";
import { trpc } from "@/lib/trpc-client";
import { MeetingRoom } from "@/components/meeting/MeetingRoom";
import { AiSidebar } from "@/components/ai/AiSidebar";
import { LoadingState } from "@/components/common/LoadingState";
import { ErrorState } from "@/components/common/ErrorState";

export default function MeetingPage() {
  const params = useParams<{ id: string }>();
  const meetingId = params.id;
  const { data: meeting, isLoading, error } = trpc.meeting.get.useQuery({
    id: meetingId
  });

  const { data: aiData } = trpc.ai.getMeetingAiData.useQuery(
    { meetingId },
    { enabled: !!meetingId }
  );

  if (isLoading) return <LoadingState label="Loading meeting..." />;
  if (error || !meeting) return <ErrorState message="Meeting not found." />;

  return (
    <div className="flex h-[calc(100vh-4rem)] flex-col gap-4 lg:flex-row">
      <div className="flex-1 rounded-lg border bg-card">
        <MeetingRoom meeting={meeting} />
      </div>
      <div className="w-full shrink-0 rounded-lg border bg-card lg:w-96">
        <AiSidebar meetingId={meetingId} aiData={aiData ?? null} />
      </div>
    </div>
  );
}

