import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-4">
      <div className="max-w-2xl text-center space-y-6">
        <h1 className="text-4xl font-bold sm:text-5xl">
          AI-powered video meetings for modern teams
        </h1>
        <p className="text-muted-foreground">
          Host high-quality video meetings with real-time AI assistance,
          auto-generated transcripts, summaries, and searchable insights.
        </p>
        <div className="flex justify-center gap-3">
          <Button asChild>
            <Link href="/(auth)/sign-up">Get started for free</Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href="/(auth)/sign-in">Sign in</Link>
          </Button>
        </div>
      </div>
    </main>
  );
}

