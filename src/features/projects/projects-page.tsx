import Link from "next/link";
import { CalendarDays, Kanban, ListChecks, Milestone, Table2, Workflow } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { projects, tasks } from "@/features/workspace/data";

export function ProjectsPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
        <div>
          <h1 className="text-3xl font-semibold">Projects</h1>
          <p className="mt-2 text-sm text-muted-foreground">Portfolio planning across boards, sprints, roadmaps, goals, docs, and reports.</p>
        </div>
        <Button>Create project</Button>
      </div>

      <Tabs defaultValue="portfolio">
        <TabsList>
          <TabsTrigger value="portfolio">Portfolio</TabsTrigger>
          <TabsTrigger value="roadmap">Roadmap</TabsTrigger>
          <TabsTrigger value="table">Table</TabsTrigger>
        </TabsList>
        <TabsContent value="portfolio" className="grid gap-4 lg:grid-cols-3">
          {projects.map((project) => {
            const projectTasks = tasks.filter((task) => task.projectId === project.id);
            return (
              <Card key={project.id}>
                <CardHeader>
                  <div>
                    <CardTitle>{project.name}</CardTitle>
                    <p className="mt-1 text-xs text-muted-foreground">{project.key}</p>
                  </div>
                  <Badge variant={project.risk === "High" ? "danger" : "default"}>{project.health}%</Badge>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-muted-foreground">{project.summary}</p>
                  <Progress value={project.progress} />
                  <div className="grid grid-cols-3 gap-2 text-center text-xs">
                    <div className="rounded-md bg-muted p-2"><div className="font-semibold">{projectTasks.length}</div><div>Tasks</div></div>
                    <div className="rounded-md bg-muted p-2"><div className="font-semibold">{project.velocity}</div><div>Velocity</div></div>
                    <div className="rounded-md bg-muted p-2"><div className="font-semibold">{project.risk}</div><div>Risk</div></div>
                  </div>
                  <Button asChild variant="outline" className="w-full">
                    <Link href={`/projects/${project.id}`}>Open project</Link>
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </TabsContent>
        <TabsContent value="roadmap">
          <Card>
            <CardHeader>
              <CardTitle>Roadmap timeline</CardTitle>
              <Badge variant="neutral">Quarter plan</Badge>
            </CardHeader>
            <CardContent className="space-y-3">
              {projects.map((project, index) => (
                <div key={project.id} className="grid gap-3 md:grid-cols-[180px_1fr] md:items-center">
                  <div className="text-sm font-medium">{project.name}</div>
                  <div className="h-10 rounded-md bg-muted p-1">
                    <div className="h-full rounded bg-primary/80" style={{ width: `${project.progress}%`, marginLeft: `${index * 6}%` }} />
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="table">
          <div className="overflow-hidden rounded-lg border bg-card">
            <table className="w-full text-sm">
              <thead className="bg-muted text-left text-muted-foreground">
                <tr>
                  <th className="p-3">Project</th>
                  <th className="p-3">Health</th>
                  <th className="p-3">Progress</th>
                  <th className="p-3">Velocity</th>
                  <th className="p-3">Risk</th>
                </tr>
              </thead>
              <tbody>
                {projects.map((project) => (
                  <tr key={project.id} className="border-t">
                    <td className="p-3 font-medium">{project.name}</td>
                    <td className="p-3">{project.health}%</td>
                    <td className="p-3">{project.progress}%</td>
                    <td className="p-3">{project.velocity}</td>
                    <td className="p-3">{project.risk}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </TabsContent>
      </Tabs>

      <div className="grid gap-3 md:grid-cols-6">
        {[
          ["Kanban", Kanban],
          ["List", ListChecks],
          ["Calendar", CalendarDays],
          ["Timeline", Milestone],
          ["Table", Table2],
          ["Workflow", Workflow]
        ].map(([label, Icon]) => (
          <div key={String(label)} className="flex items-center gap-2 rounded-lg border bg-card p-3 text-sm font-medium">
            <Icon className="h-4 w-4 text-primary" />
            {String(label)}
          </div>
        ))}
      </div>
    </div>
  );
}
