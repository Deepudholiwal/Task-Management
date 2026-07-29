import { AppShell } from "@/components/app-shell";
import { TaskDetailPage } from "@/features/tasks/task-detail-page";

export default async function Page({ params }: { params: Promise<{ taskId: string }> }) {
  const { taskId } = await params;
  return <AppShell active="/tasks"><TaskDetailPage taskId={taskId} /></AppShell>;
}
