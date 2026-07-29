import { AppShell } from "@/components/app-shell";
import { SettingsPage } from "@/features/settings/settings-page";

export default function Page() {
  return <AppShell active="/settings"><SettingsPage /></AppShell>;
}
