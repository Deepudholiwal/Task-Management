import { z } from "zod";

export const taskCreateSchema = z.object({
  title: z.string().min(3).max(180),
  description: z.string().max(8000).optional(),
  projectId: z.string().min(1),
  priority: z.enum(["LOW", "MEDIUM", "HIGH", "CRITICAL"]).default("MEDIUM"),
  assigneeId: z.string().optional(),
  dueAt: z.coerce.date().optional()
});

export const automationNodeSchema = z.object({
  id: z.string(),
  type: z.enum(["trigger", "condition", "action", "delay", "approval"]),
  label: z.string(),
  config: z.record(z.unknown()).default({})
});
