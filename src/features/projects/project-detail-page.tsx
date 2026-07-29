import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { projects, tasks } from "@/features/workspace/data";

const statuses = ["Backlog", "Todo", "In Progress", "Review", "Done"] as const;

export function ProjectDetailPage({ projectId }: { projectId: string }) {
  const project = projects.find((item) => item.id === projectId);
  if (!project) notFound();
  const projectTasks = tasks.filter((task) => task.projectId === project.id);

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
        <div>
          <Badge>{project.key}</Badge>
          <h1 className="mt-3 text-3xl font-semibold">{project.name}</h1>
          <p className="mt-2 max-w-2xl text-sm text-muted-foreground">{project.summary}</p>
        </div>
        <div className="w-full max-w-xs">
          <div className="mb-2 flex justify-between text-sm"><span>Progress</span><span>{project.progress}%</span></div>
          <Progress value={project.progress} />
        </div>
      </div>

      <Tabs defaultValue="board">
        <TabsList>
          <TabsTrigger value="board">Board</TabsTrigger>
          <TabsTrigger value="list">List</TabsTrigger>
          <TabsTrigger value="sprint">Sprint</TabsTrigger>
          <TabsTrigger value="docs">Docs</TabsTrigger>
        </TabsList>
        <TabsContent value="board" className="grid gap-3 xl:grid-cols-5">
          {statuses.map((status) => (
            <Card key={status}>
              <CardHeader>
                <CardTitle>{status}</CardTitle>
                <Badge variant="neutral">{projectTasks.filter((task) => task.status === status).length}</Badge>
              </CardHeader>
              <CardContent className="space-y-3">
                {projectTasks.filter((task) => task.status === status).map((task) => (
                  <div key={task.id} className="rounded-md border bg-background p-3">
                    <div className="text-xs font-medium text-muted-foreground">{task.key}</div>
                    <div className="mt-1 text-sm font-medium">{task.title}</div>
                    <div className="mt-3 flex items-center justify-between">
                      <Badge variant={task.priority === "Critical" ? "danger" : "neutral"}>{task.priority}</Badge>
                      <span className="text-xs text-muted-foreground">{task.storyPoints} pts</span>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          ))}
        </TabsContent>
        <TabsContent value="list">
          <Card>
            <CardContent className="pt-4">
              {projectTasks.map((task) => (
                <div key={task.id} className="grid gap-3 border-b py-3 last:border-0 md:grid-cols-[90px_1fr_120px_110px] md:items-center">
                  <span className="text-sm font-medium text-muted-foreground">{task.key}</span>
                  <span className="text-sm font-medium">{task.title}</span>
                  <Badge variant="neutral">{task.status}</Badge>
                  <Badge variant={task.priority === "Critical" ? "danger" : "default"}>{task.priority}</Badge>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="sprint">
          <Card><CardHeader><CardTitle>Sprint plan</CardTitle><Badge variant="warning">68% committed</Badge></CardHeader><CardContent className="text-sm text-muted-foreground">Capacity, velocity, carry-over, and blocker planning are consolidated here.</CardContent></Card>
        </TabsContent>
        <TabsContent value="docs">
          <Card><CardHeader><CardTitle>Project wiki</CardTitle></CardHeader><CardContent className="text-sm text-muted-foreground">PRDs, decision logs, release notes, retrospectives, and runbooks.</CardContent></Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
