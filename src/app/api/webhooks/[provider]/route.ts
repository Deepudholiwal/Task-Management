import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest, { params }: { params: Promise<{ provider: string }> }) {
  const payload = await request.json().catch(() => ({}));
  const { provider } = await params;
  return NextResponse.json({
    accepted: true,
    provider,
    receivedAt: new Date().toISOString(),
    eventKeys: Object.keys(payload as Record<string, unknown>)
  });
}
