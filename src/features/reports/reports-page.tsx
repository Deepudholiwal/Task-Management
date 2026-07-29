"use client";

import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid, BarChart, Bar } from "recharts";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { sprintBurndown, workload } from "@/features/workspace/data";

export function ReportsPage() {
  return (
    <div className="space-y-6">
      <div><h1 className="text-3xl font-semibold">Reports</h1><p className="mt-2 text-sm text-muted-foreground">Sprint, velocity, burndown, cycle time, lead time, aging, workload, completion, forecast, and team analytics.</p></div>
      <div className="grid gap-4 lg:grid-cols-2">
        <Card><CardHeader><CardTitle>Velocity forecast</CardTitle><Badge>+12%</Badge></CardHeader><CardContent className="h-72"><ResponsiveContainer width="100%" height="100%"><LineChart data={sprintBurndown}><CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" /><XAxis dataKey="day" /><YAxis /><Tooltip /><Line dataKey="actual" stroke="hsl(var(--primary))" strokeWidth={2} /><Line dataKey="ideal" stroke="hsl(var(--accent))" strokeWidth={2} /></LineChart></ResponsiveContainer></CardContent></Card>
        <Card><CardHeader><CardTitle>Team workload</CardTitle><Badge variant="warning">1 overloaded</Badge></CardHeader><CardContent className="h-72"><ResponsiveContainer width="100%" height="100%"><BarChart data={workload}><CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" /><XAxis dataKey="name" /><YAxis /><Tooltip /><Bar dataKey="planned" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} /><Bar dataKey="capacity" fill="hsl(var(--secondary))" radius={[4, 4, 0, 0]} /></BarChart></ResponsiveContainer></CardContent></Card>
      </div>
      <div className="grid gap-3 md:grid-cols-4">
        {["Cycle time: 4.2d", "Lead time: 7.8d", "Task aging: 19", "Forecast: Sep 12"].map((item) => <Card key={item}><CardContent className="p-4 text-sm font-medium">{item}</CardContent></Card>)}
      </div>
    </div>
  );
}
