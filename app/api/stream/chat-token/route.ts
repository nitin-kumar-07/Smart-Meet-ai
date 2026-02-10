import { NextResponse } from "next/server";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const callId = searchParams.get("callId");
  if (!callId) {
    return NextResponse.json({ error: "Missing callId" }, { status: 400 });
  }

  // TODO: replace with real Stream Chat server-side token generation.
  // For now, return placeholders; do not ship this to production.
  return NextResponse.json({
    apiKey: process.env.STREAM_CHAT_API_KEY,
    token: "DEVELOPMENT_STREAM_CHAT_TOKEN",
    userId: "demo-user"
  });
}

