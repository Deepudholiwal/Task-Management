import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  const body = (await request.json().catch(() => ({}))) as { prompt?: string };
  return NextResponse.json({
    answer:
      "The current workspace risk is concentrated in sprint capacity planning and dependency review. Prioritize critical sprint work, then clear integration security sign-off.",
    prompt: body.prompt ?? ""
  });
}
