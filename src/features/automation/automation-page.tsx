import { GitBranch, Hourglass, Mail, MousePointer2, ShieldCheck, Webhook } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { automations } from "@/features/workspace/data";

const nodes = [
  { label: "Task created", type: "IF", icon: MousePointer2 },
  { label: "Priority is critical", type: "Condition", icon: ShieldCheck },
  { label: "Delay 15 min", type: "Delay", icon: Hourglass },
  { label: "Send email", type: "Action", icon: Mail },
  { label: "Call webhook", type: "Action", icon: Webhook }
];

export function AutomationPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end"><div><h1 className="text-3xl font-semibold">Automation</h1><p className="mt-2 text-sm text-muted-foreground">Visual workflows for triggers, conditions, approvals, delays, notifications, and webhooks.</p></div><Button>New workflow</Button></div>
      <div className="grid gap-4 xl:grid-cols-[280px_1fr]">
        <Card><CardHeader><CardTitle>Workflow library</CardTitle></CardHeader><CardContent className="space-y-3">{automations.map((automation) => <div key={automation.id} className="rounded-md border p-3"><div className="text-sm font-medium">{automation.name}</div><p className="mt-1 text-xs text-muted-foreground">{automation.trigger}</p></div>)}</CardContent></Card>
        <Card><CardHeader><CardTitle>Builder canvas</CardTitle><Badge variant="neutral">Drag and drop ready</Badge></CardHeader><CardContent><div className="grid gap-3 md:grid-cols-5">{nodes.map((node) => { const Icon = node.icon; return <div key={node.label} className="rounded-lg border bg-background p-4 text-center"><Icon className="mx-auto h-5 w-5 text-primary" /><Badge className="mt-3" variant="neutral">{node.type}</Badge><div className="mt-2 text-sm font-medium">{node.label}</div></div>; })}</div><div className="mt-6 rounded-md border border-dashed p-6 text-center text-sm text-muted-foreground"><GitBranch className="mx-auto mb-2 h-5 w-5" />Drop nodes here to create a versioned workflow.</div></CardContent></Card>
      </div>
    </div>
  );
}
