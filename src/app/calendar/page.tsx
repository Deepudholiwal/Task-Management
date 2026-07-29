import { AppShell } from "@/components/app-shell";
import { CalendarPage } from "@/features/calendar/calendar-page";

export default function Page() {
  return <AppShell active="/calendar"><CalendarPage /></AppShell>;
}
