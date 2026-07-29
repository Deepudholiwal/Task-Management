"use server";

import { revalidatePath } from "next/cache";
import { taskCreateSchema } from "@/lib/validation";

export async function createTaskAction(formData: FormData) {
  const payload = taskCreateSchema.parse({
    title: formData.get("title"),
    description: formData.get("description") ?? "",
    projectId: formData.get("projectId"),
    priority: formData.get("priority") ?? "MEDIUM",
    assigneeId: formData.get("assigneeId") ?? undefined,
    dueAt: formData.get("dueAt") || undefined
  });

  revalidatePath("/projects");
  return {
    ok: true,
    task: {
      id: `draft-${Date.now()}`,
      ...payload
    }
  };
}
