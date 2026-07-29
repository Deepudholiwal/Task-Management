import { AppShell } from "@/components/app-shell";
import { ProjectDetailPage } from "@/features/projects/project-detail-page";

export default async function Page({ params }: { params: Promise<{ projectId: string }> }) {
  const { projectId } = await params;
  return (
    <AppShell active="/projects">
      <ProjectDetailPage projectId={projectId} />
    </AppShell>
  );
}
