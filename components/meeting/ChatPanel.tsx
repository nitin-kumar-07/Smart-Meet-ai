"use client";

import {
  Chat,
  Channel,
  Window,
  MessageList,
  MessageInput
} from "stream-chat-react";
import { useEffect, useState } from "react";
import { StreamChat } from "stream-chat";

export function ChatPanel({ call }: { call: any }) {
  const [client, setClient] = useState<StreamChat | null>(null);
  const [channel, setChannel] = useState<any>(null);

  useEffect(() => {
    async function init() {
      const res = await fetch(
        `/api/stream/chat-token?callId=${call.id}`
      );
      const { apiKey, token, userId } = await res.json();

      const chat = StreamChat.getInstance(apiKey);
      await chat.connectUser({ id: userId }, token);

      const ch = chat.channel("messaging", `meeting-${call.id}`, {
        name: call.state?.custom?.title ?? "Meeting Chat"
      });
      await ch.watch();

      setClient(chat);
      setChannel(ch);
    }
    void init();
  }, [call]);

  if (!client || !channel) {
    return (
      <div className="flex h-64 items-center justify-center">
        <p className="text-muted-foreground">Loading chat...</p>
      </div>
    );
  }

  return (
    <Chat client={client} theme="messaging light">
      <Channel channel={channel}>
        <Window>
          <MessageList />
          <MessageInput />
        </Window>
      </Channel>
    </Chat>
  );
}

