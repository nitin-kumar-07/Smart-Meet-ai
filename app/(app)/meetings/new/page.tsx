"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { trpc } from "@/lib/trpc-client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export default function NewMeetingPage() {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const createMeeting = trpc.meeting.create.useMutation({
    onSuccess(meeting) {
      router.push(`/meetings/${meeting.id}`);
    }
  });

  return (
    <div className="mx-auto max-w-xl space-y-4">
      <h1 className="text-2xl font-semibold">New meeting</h1>
      <Input
        placeholder="Meeting title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <Textarea
        placeholder="Description (optional)"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <Button
        onClick={() =>
          createMeeting.mutate({
            title,
            description: description || undefined
          })
        }
        disabled={!title || createMeeting.isPending}
      >
        {createMeeting.isPending ? "Creating..." : "Create meeting"}
      </Button>
    </div>
  );
}

