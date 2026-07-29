import { AppShell } from "@/components/app-shell";
import { AiPage } from "@/features/ai/ai-page";

export default function Page() {
  return <AppShell active="/ai"><AiPage /></AppShell>;
}
