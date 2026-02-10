"use client";

import Link from "next/link";
import { trpc } from "@/lib/trpc-client";
import { Button } from "@/components/ui/button";
import { LoadingState } from "@/components/common/LoadingState";
import { EmptyState } from "@/components/common/EmptyState";

export default function DashboardPage() {
  const { data: meetings, isLoading } = trpc.meeting.list.useQuery();

  if (isLoading) return <LoadingState label="Loading your meetings..." />;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-2xl font-semibold">Your meetings</h1>
        <Button asChild>
          <Link href="/meetings/new">New meeting</Link>
        </Button>
      </div>

      {(!meetings || meetings.length === 0) && (
        <EmptyState
          title="No meetings yet"
          description="Create your first AI-powered meeting."
        />
      )}

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {meetings?.map((m) => (
          <Link
            key={m.id}
            href={`/meetings/${m.id}`}
            className="rounded-lg border bg-card p-4 hover:bg-accent"
          >
            <h2 className="font-medium">{m.title}</h2>
            <p className="line-clamp-2 text-sm text-muted-foreground">
              {m.description}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}

