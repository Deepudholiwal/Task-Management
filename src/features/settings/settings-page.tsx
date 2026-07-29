import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const settings = ["Workspace profile", "Members and roles", "Custom fields", "Templates", "Integrations", "Import and export", "Localization", "Accessibility", "Security policies", "Audit logs"];

export function SettingsPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end"><div><h1 className="text-3xl font-semibold">Settings</h1><p className="mt-2 text-sm text-muted-foreground">Admin controls for enterprise governance and workspace configuration.</p></div><Button>Invite members</Button></div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{settings.map((item) => <Card key={item}><CardHeader><CardTitle>{item}</CardTitle><Badge variant="neutral">Configured</Badge></CardHeader><CardContent className="text-sm text-muted-foreground">Manage {item.toLowerCase()} with role-aware access and audit history.</CardContent></Card>)}</div>
    </div>
  );
}
