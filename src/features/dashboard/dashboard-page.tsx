"use client";

import { motion } from "framer-motion";
import { Area, AreaChart, Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { AlertTriangle, ArrowUpRight, Bot, CheckCircle2, Clock, Flame, Target } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Avatar } from "@/components/ui/avatar";
import { projects, sprintBurndown, tasks, workload } from "@/features/workspace/data";
import { formatNumber } from "@/lib/utils";

const metrics = [
  { label: "Portfolio health", value: "84%", icon: Target, tone: "text-primary" },
  { label: "Open work", value: "1,248", icon: CheckCircle2, tone: "text-accent" },
  { label: "At-risk tasks", value: "23", icon: AlertTriangle, tone: "text-destructive" },
  { label: "Avg cycle time", value: "4.2d", icon: Clock, tone: "text-secondary" }
];

export function DashboardPage() {
  return (
    <div className="space-y-6">
      <section className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <Badge variant="default">AI workspace brief ready</Badge>
          <h1 className="mt-3 text-3xl font-semibold tracking-normal">Plan, ship, and understand work faster.</h1>
          <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
            A unified command center for projects, sprints, risk, workload, automation, and team execution.
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">Import</Button>
          <Button>Plan sprint</Button>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {metrics.map((metric, index) => {
          const Icon = metric.icon;
          return (
            <motion.div key={metric.label} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.04 }}>
              <Card>
                <CardHeader>
                  <CardTitle className="text-muted-foreground">{metric.label}</CardTitle>
                  <Icon className={metric.tone + " h-5 w-5"} />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-semibold">{metric.value}</div>
                  <div className="mt-2 flex items-center gap-1 text-xs text-muted-foreground">
                    <ArrowUpRight className="h-3 w-3 text-primary" />
                    Updated from live workspace signals
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </section>

      <section className="grid gap-4 xl:grid-cols-[1.4fr_0.8fr]">
        <Card>
          <CardHeader>
            <div>
              <CardTitle>Sprint burndown</CardTitle>
              <p className="text-sm text-muted-foreground">Committed work versus current completion trend.</p>
            </div>
            <Badge variant="warning">11 pts behind ideal</Badge>
          </CardHeader>
          <CardContent className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={sprintBurndown}>
                <defs>
                  <linearGradient id="actual" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity={0.35} />
                    <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="day" tickLine={false} axisLine={false} />
                <YAxis tickLine={false} axisLine={false} />
                <Tooltip />
                <Area type="monotone" dataKey="ideal" stroke="hsl(var(--muted-foreground))" fill="transparent" strokeDasharray="5 5" />
                <Area type="monotone" dataKey="actual" stroke="hsl(var(--primary))" fill="url(#actual)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div>
              <CardTitle>AI risk brief</CardTitle>
              <p className="text-sm text-muted-foreground">Generated from deadlines, dependencies, comments, and workload.</p>
            </div>
            <Bot className="h-5 w-5 text-primary" />
          </CardHeader>
          <CardContent className="space-y-3">
            {tasks.slice(0, 3).map((task) => (
              <div key={task.id} className="rounded-md border p-3">
                <div className="flex items-center justify-between gap-3">
                  <div className="text-sm font-medium">{task.key}</div>
                  <Badge variant={task.priority === "Critical" ? "danger" : "neutral"}>{task.priority}</Badge>
                </div>
                <p className="mt-2 text-sm text-muted-foreground">{task.aiRisk}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </section>

      <section className="grid gap-4 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <CardHeader>
            <CardTitle>Project portfolio</CardTitle>
            <Badge variant="neutral">{projects.length} active projects</Badge>
          </CardHeader>
          <CardContent className="space-y-4">
            {projects.map((project) => (
              <div key={project.id} className="grid gap-3 rounded-md border p-4 md:grid-cols-[1fr_150px_110px] md:items-center">
                <div>
                  <div className="font-medium">{project.name}</div>
                  <p className="mt-1 text-sm text-muted-foreground">{project.summary}</p>
                </div>
                <div>
                  <div className="mb-2 flex justify-between text-xs text-muted-foreground">
                    <span>Progress</span>
                    <span>{project.progress}%</span>
                  </div>
                  <Progress value={project.progress} />
                </div>
                <Badge variant={project.risk === "High" ? "danger" : project.risk === "Medium" ? "warning" : "default"}>{project.risk} risk</Badge>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Workload</CardTitle>
            <Flame className="h-5 w-5 text-accent" />
          </CardHeader>
          <CardContent>
            <div className="h-56">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={workload}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="name" tickLine={false} axisLine={false} />
                  <YAxis tickLine={false} axisLine={false} />
                  <Tooltip />
                  <Bar dataKey="planned" fill="hsl(var(--accent))" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="capacity" fill="hsl(var(--muted-foreground))" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-4 space-y-3">
              {workload.map((person) => (
                <div key={person.name} className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <Avatar name={person.name} />
                    <span>{person.name}</span>
                  </div>
                  <span className="text-muted-foreground">{formatNumber((person.planned / person.capacity) * 100)}%</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
