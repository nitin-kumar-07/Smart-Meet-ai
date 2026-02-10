"use client";

import {
  StreamVideo,
  StreamTheme,
  SpeakerLayout,
  CallControls
} from "@stream-io/video-react-sdk";
import { useEffect, useState } from "react";
import { ChatPanel } from "./ChatPanel";

type MeetingRoomProps = {
  meeting: {
    id: string;
    streamCallId: string;
    title: string;
  };
};

export function MeetingRoom({ meeting }: MeetingRoomProps) {
  const [client, setClient] = useState<any>(null);
  const [call, setCall] = useState<any>(null);

  useEffect(() => {
    async function init() {
      const tokenRes = await fetch(
        `/api/stream/token?callId=${meeting.streamCallId}`
      );
      const { apiKey, token, userId } = await tokenRes.json();

      const { StreamVideoClient } = await import("@stream-io/video-client");
      const c = new StreamVideoClient({ apiKey, user: { id: userId }, token });
      const call = c.call("default", meeting.streamCallId);
      await call.join({ create: true });

      setClient(c);
      setCall(call);
    }
    void init();
  }, [meeting.streamCallId]);

  if (!client || !call) {
    return (
      <div className="flex h-full items-center justify-center">
        <p className="text-muted-foreground">Connecting to meeting...</p>
      </div>
    );
  }

  return (
    <StreamVideo client={client}>
      <StreamTheme>
        <div className="flex h-full flex-col">
          <div className="flex-1">
            <SpeakerLayout />
          </div>
          <div className="flex items-center justify-between border-t p-2">
            <CallControls />
          </div>
          <div className="border-t">
            <ChatPanel call={call} />
          </div>
        </div>
      </StreamTheme>
    </StreamVideo>
  );
}

