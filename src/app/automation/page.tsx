import { AppShell } from "@/components/app-shell";
import { AutomationPage } from "@/features/automation/automation-page";

export default function Page() {
  return <AppShell active="/automation"><AutomationPage /></AppShell>;
}
