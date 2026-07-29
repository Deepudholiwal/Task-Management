import { format } from "date-fns";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { tasks } from "@/features/workspace/data";

export function CalendarPage() {
  return (
    <div className="space-y-6">
      <div><h1 className="text-3xl font-semibold">Calendar</h1><p className="mt-2 text-sm text-muted-foreground">Deadlines, sprint ceremonies, milestones, releases, and workload overlays.</p></div>
      <div className="grid gap-3 md:grid-cols-7">
        {Array.from({ length: 14 }).map((_, index) => (
          <Card key={index} className="min-h-36">
            <CardHeader className="p-3"><CardTitle>{index + 1}</CardTitle></CardHeader>
            <CardContent className="space-y-2 p-3 pt-0">
              {tasks.filter((_, taskIndex) => taskIndex % 14 === index % 5).slice(0, 1).map((task) => (
                <div key={task.id} className="rounded-md bg-primary/10 p-2 text-xs">
                  <div className="font-medium">{task.key}</div>
                  <div className="text-muted-foreground">{format(task.due, "MMM d")}</div>
                </div>
              ))}
            </CardContent>
          </Card>
        ))}
      </div>
      <Card><CardHeader><CardTitle>Upcoming milestones</CardTitle><Badge variant="warning">3 need attention</Badge></CardHeader><CardContent className="text-sm text-muted-foreground">Release readiness, sprint review, stakeholder sign-off, and integration launch windows.</CardContent></Card>
    </div>
  );
}
