# Nexus Work Product Blueprint

## 1. Product Research

Enterprise work tools are powerful but often bury the daily workflow under configuration. Nexus Work prioritizes fast orientation, plain-language work planning, flexible views, and AI assistance that explains risk instead of hiding it in dashboards.

Primary competitors: Jira, ClickUp, Monday.com, Asana, Linear, Azure DevOps, Trello, Notion.

Product stance: Linear-grade speed, Notion-grade clarity, ClickUp breadth, Jira-grade governance.

## 2. Feature List

Core: workspaces, organizations, projects, folders, boards, epics, sprints, stories, tasks, subtasks, custom fields, dependencies, comments, activity, notifications, automation, reports, wiki, documents, templates, settings, admin, permissions, integrations, and AI assistant.

Views: dashboard, list, kanban, calendar, timeline, roadmap, table, gallery, mind map, workload, sprint board.

AI: natural language task creation, sprint planning, risk prediction, duplicate detection, dependency suggestions, estimation, auto labels, auto priority, smart search, and chat.

## 3. Information Architecture

Global shell: workspace switcher, global search, create command, notifications, profile.

Primary navigation: Dashboard, Projects, My Work, Calendar, Reports, Automation, Wiki, AI Assistant, Settings.

Project navigation: Overview, Board, List, Sprint, Timeline, Roadmap, Reports, Docs, Settings.

Task surface: overview, description, checklist, relations, comments, activity, attachments, AI insights, history.

## 4. Database Schema

The domain is multi-tenant. Workspaces own organizations, members, projects, teams, roles, automations, templates, and audit events. Projects own boards, statuses, sprints, epics, tasks, documents, reports, and custom views.

## 5. Prisma Schema

Implemented in `prisma/schema.prisma` with tenant-aware IDs, membership roles, project hierarchy, task relationships, audit history, automation definitions, notifications, documents, and Auth.js tables.

## 6. Folder Structure

Feature-based architecture:

```text
src/app                 App Router routes and layouts
src/features            Product modules
src/components/ui       Reusable design-system primitives
src/lib                 Shared utilities, auth, validation, data
prisma                  Database schema
```

## 7. API Design

Server actions own mutations. Route handlers expose integration and realtime-compatible contracts:

- `GET /api/projects`
- `POST /api/tasks`
- `GET /api/reports/portfolio`
- `POST /api/ai/assistant`
- `POST /api/webhooks/:provider`

## 8. State Management

Server Components fetch stable data. Zustand stores local UI state such as active workspace, selected project, command palette state, filters, and theme. TanStack Query is reserved for frequently refreshed client data.

## 9. Authentication Flow

Auth.js handles sessions and adapters. Workspace membership gates all tenant data. Roles provide coarse access, permissions provide fine-grained overrides.

## 10. UI Design System

The interface is dense, calm, and operational. Layout uses a persistent shell, compact navigation, high-contrast surfaces, restrained motion, clear task metadata, and quick actions.

## 11. Design Tokens

Tokens live in `src/app/globals.css` and `tailwind.config.ts`: color, radius, spacing, shadow, typography, chart colors, focus rings, and dark mode variables.

## 12. Component Library

Reusable primitives include buttons, badges, cards, tabs, progress, avatars, inputs, dialogs, and analytics panels. Product components compose primitives, not bespoke CSS islands.

## 13. Routing Structure

```text
/                       Product app dashboard
/projects               Project portfolio
/projects/[projectId]   Project command center
/tasks/[taskId]         Task detail
/calendar               Calendar planning
/reports                Reports and analytics
/automation             Workflow builder
/settings               Workspace settings
```

## 14. Dashboard Layout

The dashboard presents portfolio health, sprint progress, workload, risk, recent activity, AI brief, and upcoming deadlines.

## 15. Project Module

Projects include health, goals, folders, boards, timeline, roadmap, docs, members, and linked reports.

## 16. Task Module

Tasks support title, description, assignee, reporter, priority, status, dates, sprint, epic, labels, points, estimates, attachments, comments, checklist, relations, followers, history, and AI signals.

## 17. Sprint Module

Sprint planning supports capacity, committed points, completed points, velocity, burndown, carry-over, blockers, and retrospectives.

## 18. Calendar Module

Calendar consolidates due dates, sprint events, milestones, releases, review meetings, and workload overlays.

## 19. Reports Module

Reports include sprint, velocity, burndown, cycle time, lead time, aging, workload, performance, completion, forecast, team analytics, and project analytics.

## 20. AI Module

AI is designed as assistive infrastructure: it suggests, summarizes, flags risk, and creates drafts while keeping user control over final state changes.

## 21. Automation Module

The automation builder models trigger, condition, action, delay, approval, notification, and webhook nodes. Workflows are versioned and auditable.

## 22. Settings Module

Settings cover workspace profile, billing hooks, members, roles, permissions, integrations, import/export, localization, accessibility, templates, and admin policies.

## 23. Complete Implementation

This repository contains a production-oriented application foundation with reusable UI, route structure, Prisma schema, validation, mock domain data, dashboard, project, task, calendar, reports, automation, settings, and AI screens. External providers require environment configuration before live deployment.
