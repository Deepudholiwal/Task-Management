import { addDays, subDays } from "date-fns";

export type Priority = "Low" | "Medium" | "High" | "Critical";
export type Status = "Backlog" | "Todo" | "In Progress" | "Review" | "Done";

export const members = [
  { id: "u1", name: "Avery Stone", role: "Product Lead", capacity: 32 },
  { id: "u2", name: "Mina Rao", role: "Engineering Lead", capacity: 36 },
  { id: "u3", name: "Jon Bell", role: "Designer", capacity: 28 },
  { id: "u4", name: "Sara Kim", role: "QA Lead", capacity: 30 }
];

export const projects = [
  {
    id: "proj-platform",
    key: "NW",
    name: "Nexus Work Platform",
    summary: "Core platform experience, task intelligence, and enterprise governance.",
    health: 87,
    progress: 68,
    velocity: 42,
    risk: "Medium",
    due: addDays(new Date(), 24)
  },
  {
    id: "proj-mobile",
    key: "MOB",
    name: "Mobile Companion",
    summary: "Responsive field workflows, notifications, and offline capture.",
    health: 74,
    progress: 46,
    velocity: 28,
    risk: "High",
    due: addDays(new Date(), 42)
  },
  {
    id: "proj-integrations",
    key: "INT",
    name: "Integration Hub",
    summary: "GitHub, Slack, Outlook, Google Calendar, webhooks, REST, and GraphQL.",
    health: 91,
    progress: 72,
    velocity: 37,
    risk: "Low",
    due: addDays(new Date(), 31)
  }
];

export const tasks = [
  {
    id: "task-1",
    key: "NW-101",
    title: "Design unified task detail panel",
    description: "Create a calm task surface for rich text, AI insights, comments, dependencies, and version history.",
    status: "In Progress" as Status,
    priority: "High" as Priority,
    projectId: "proj-platform",
    assignee: members[2],
    reporter: members[0],
    storyPoints: 8,
    estimate: "2d",
    logged: "6h",
    due: addDays(new Date(), 4),
    labels: ["UX", "Tasks"],
    aiRisk: "Dependency mapping still needs engineering review."
  },
  {
    id: "task-2",
    key: "NW-118",
    title: "Implement sprint capacity planner",
    description: "Support velocity, PTO, carry-over, committed points, and overload warnings.",
    status: "Todo" as Status,
    priority: "Critical" as Priority,
    projectId: "proj-platform",
    assignee: members[1],
    reporter: members[0],
    storyPoints: 13,
    estimate: "4d",
    logged: "0h",
    due: addDays(new Date(), 9),
    labels: ["Sprint", "Reports"],
    aiRisk: "Critical path for sprint board launch."
  },
  {
    id: "task-3",
    key: "INT-44",
    title: "Create GitHub webhook ingestion contract",
    description: "Normalize branch, commit, PR, review, and deployment events into activity records.",
    status: "Review" as Status,
    priority: "Medium" as Priority,
    projectId: "proj-integrations",
    assignee: members[1],
    reporter: members[0],
    storyPoints: 5,
    estimate: "1d",
    logged: "7h",
    due: addDays(new Date(), 2),
    labels: ["Integrations", "API"],
    aiRisk: "Schema is stable; pending security sign-off."
  },
  {
    id: "task-4",
    key: "MOB-29",
    title: "Offline task capture queue",
    description: "Persist drafts locally and sync conflict-free when connection returns.",
    status: "Backlog" as Status,
    priority: "High" as Priority,
    projectId: "proj-mobile",
    assignee: members[3],
    reporter: members[0],
    storyPoints: 8,
    estimate: "3d",
    logged: "0h",
    due: addDays(new Date(), 16),
    labels: ["PWA", "Mobile"],
    aiRisk: "Needs sync test matrix."
  },
  {
    id: "task-5",
    key: "NW-87",
    title: "Audit role permission matrix",
    description: "Validate Owner, Admin, Manager, Lead, Developer, QA, Client, Guest, and custom roles.",
    status: "Done" as Status,
    priority: "Medium" as Priority,
    projectId: "proj-platform",
    assignee: members[0],
    reporter: members[0],
    storyPoints: 3,
    estimate: "1d",
    logged: "1d",
    due: subDays(new Date(), 2),
    labels: ["Security", "Admin"],
    aiRisk: "No active risk."
  }
];

export const sprintBurndown = [
  { day: "Mon", ideal: 52, actual: 52 },
  { day: "Tue", ideal: 43, actual: 47 },
  { day: "Wed", ideal: 34, actual: 38 },
  { day: "Thu", ideal: 26, actual: 31 },
  { day: "Fri", ideal: 17, actual: 18 },
  { day: "Next", ideal: 8, actual: 11 }
];

export const workload = members.map((member, index) => ({
  name: member.name.split(" ")[0],
  planned: [24, 34, 27, 31][index],
  capacity: member.capacity
}));

export const automations = [
  { id: "auto-1", name: "Critical risk escalation", trigger: "Task risk becomes critical", action: "Notify lead and create review subtask" },
  { id: "auto-2", name: "PR moved to review", trigger: "GitHub pull request opened", action: "Move linked task to Review" },
  { id: "auto-3", name: "Sprint rollover", trigger: "Sprint ends", action: "Move unfinished tasks to planning queue" }
];
