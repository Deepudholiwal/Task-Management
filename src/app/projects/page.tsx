import { AppShell } from "@/components/app-shell";
import { ProjectsPage } from "@/features/projects/projects-page";

export default function Page() {
  return (
    <AppShell active="/projects">
      <ProjectsPage />
    </AppShell>
  );
}
