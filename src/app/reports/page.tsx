import { AppShell } from "@/components/app-shell";
import { ReportsPage } from "@/features/reports/reports-page";

export default function Page() {
  return <AppShell active="/reports"><ReportsPage /></AppShell>;
}
