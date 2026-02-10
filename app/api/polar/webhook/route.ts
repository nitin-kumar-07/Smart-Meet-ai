import { NextResponse } from "next/server";
import { syncSubscriptionFromPolar } from "@/lib/polar";

export async function POST(req: Request) {
  const body = await req.text();
  const event = JSON.parse(body);

  // TODO: verify signature using POLAR_WEBHOOK_SECRET
  if (
    event.type === "subscription.created" ||
    event.type === "subscription.updated"
  ) {
    await syncSubscriptionFromPolar(event);
  }

  return NextResponse.json({ received: true });
}

