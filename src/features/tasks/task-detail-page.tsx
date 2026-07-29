import { notFound } from "next/navigation";
import { format } from "date-fns";
import { Bot, Calendar, Clock, Link2, Paperclip, ShieldAlert } from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { tasks } from "@/features/workspace/data";

export function TaskDetailPage({ taskId }: { taskId: string }) {
  const task = tasks.find((item) => item.id === taskId);
  if (!task) notFound();

  return (
    <div className="grid gap-6 xl:grid-cols-[1fr_360px]">
      <section className="space-y-4">
        <div>
          <Badge variant="neutral">{task.key}</Badge>
          <h1 className="mt-3 text-3xl font-semibold">{task.title}</h1>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">{task.description}</p>
        </div>
        <Card>
          <CardHeader><CardTitle>Rich description</CardTitle><Button variant="outline">Edit</Button></CardHeader>
          <CardContent className="space-y-3 text-sm text-muted-foreground">
            <p>Acceptance criteria, markdown, embedded docs, checklists, mentions, and AI summaries live in this TipTap-powered content surface.</p>
            <div className="space-y-2">
              {["Dependency relationships are visible", "AI risk is explainable", "History records every field change"].map((item) => (
                <label key={item} className="flex items-center gap-2 rounded-md border p-3">
                  <input type="checkbox" className="h-4 w-4 accent-primary" />
                  {item}
                </label>
              ))}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Comments and activity</CardTitle><Badge variant="neutral">Realtime</Badge></CardHeader>
          <CardContent className="space-y-3">
            {["Avery updated priority from Medium to High.", "Mina linked this to NW-118.", "AI generated a risk summary from latest comments."].map((activity) => (
              <div key={activity} className="flex gap-3 rounded-md border p-3 text-sm">
                <Avatar name={activity} />
                <span className="text-muted-foreground">{activity}</span>
              </div>
            ))}
          </CardContent>
        </Card>
      </section>

      <aside className="space-y-4">
        <Card>
          <CardHeader><CardTitle>Task fields</CardTitle><Badge variant={task.priority === "Critical" ? "danger" : "default"}>{task.priority}</Badge></CardHeader>
          <CardContent className="space-y-3 text-sm">
            <Field label="Status" value={task.status} />
            <Field label="Assignee" value={task.assignee.name} />
            <Field label="Reporter" value={task.reporter.name} />
            <Field label="Due date" value={format(task.due, "MMM d, yyyy")} />
            <Field label="Story points" value={`${task.storyPoints}`} />
            <Field label="Estimate" value={task.estimate} />
            <Field label="Time logged" value={task.logged} />
            <Progress value={task.status === "Done" ? 100 : task.status === "Review" ? 82 : task.status === "In Progress" ? 54 : 18} />
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>AI insight</CardTitle><Bot className="h-5 w-5 text-primary" /></CardHeader>
          <CardContent className="space-y-3 text-sm text-muted-foreground">
            <div className="flex gap-2"><ShieldAlert className="mt-0.5 h-4 w-4 text-accent" /><span>{task.aiRisk}</span></div>
            <div className="flex gap-2"><Calendar className="mt-0.5 h-4 w-4 text-primary" /><span>Suggested deadline confidence is high based on estimate and dependency count.</span></div>
            <div className="flex gap-2"><Clock className="mt-0.5 h-4 w-4 text-secondary" /><span>Suggested priority matches current sprint objective.</span></div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Relations</CardTitle><Link2 className="h-5 w-5 text-muted-foreground" /></CardHeader>
          <CardContent className="space-y-2">
            {["Blocks NW-118", "Related to INT-44", "Child task: QA checklist"].map((relation) => <Badge key={relation} variant="neutral">{relation}</Badge>)}
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Attachments</CardTitle><Paperclip className="h-5 w-5 text-muted-foreground" /></CardHeader>
          <CardContent className="text-sm text-muted-foreground">UploadThing integration slot for specs, images, and review files.</CardContent>
        </Card>
      </aside>
    </div>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return <div className="flex justify-between gap-4 border-b pb-2 last:border-0"><span className="text-muted-foreground">{label}</span><span className="font-medium">{value}</span></div>;
}
