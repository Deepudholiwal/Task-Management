import { NextResponse } from "next/server";
import { projects, sprintBurndown, workload } from "@/features/workspace/data";

export async function GET() {
  const health = Math.round(projects.reduce((sum, project) => sum + project.health, 0) / projects.length);
  return NextResponse.json({
    health,
    activeProjects: projects.length,
    sprintBurndown,
    workload
  });
}
