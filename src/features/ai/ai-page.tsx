import { Bot, Brain, Search, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export function AiPage() {
  return (
    <div className="space-y-6">
      <div><Badge><Sparkles className="mr-1 h-3 w-3" />AI copilot</Badge><h1 className="mt-3 text-3xl font-semibold">Ask, plan, summarize, and de-risk work.</h1><p className="mt-2 text-sm text-muted-foreground">Natural language task creation, sprint planning, duplicate detection, estimation, smart search, and risk prediction.</p></div>
      <Card><CardHeader><CardTitle>Workspace chat</CardTitle><Bot className="h-5 w-5 text-primary" /></CardHeader><CardContent className="space-y-4"><div className="rounded-lg bg-muted p-4 text-sm">What should the team focus on before the next sprint review?</div><div className="rounded-lg border p-4 text-sm text-muted-foreground">Three items need attention: sprint capacity planner, task detail panel dependency review, and GitHub webhook security sign-off.</div><div className="flex gap-2"><Input placeholder="Ask about tasks, risks, people, reports, or docs" /><Button><Search className="h-4 w-4" />Ask</Button></div></CardContent></Card>
      <div className="grid gap-4 md:grid-cols-3">{["Create tasks from meeting notes", "Estimate sprint capacity", "Find duplicate work"].map((item) => <Card key={item}><CardContent className="flex items-center gap-3 p-4"><Brain className="h-5 w-5 text-accent" /><span className="text-sm font-medium">{item}</span></CardContent></Card>)}</div>
    </div>
  );
}
