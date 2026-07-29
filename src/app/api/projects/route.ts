import { NextResponse } from "next/server";
import { projects } from "@/features/workspace/data";

export async function GET() {
  return NextResponse.json({ projects });
}
