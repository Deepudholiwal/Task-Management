"use client";

import { create } from "zustand";

type ViewMode = "dashboard" | "list" | "kanban" | "calendar" | "timeline" | "roadmap" | "workload";

type WorkspaceState = {
  activeWorkspaceId: string;
  activeProjectId: string;
  viewMode: ViewMode;
  searchOpen: boolean;
  setActiveProject: (projectId: string) => void;
  setViewMode: (viewMode: ViewMode) => void;
  setSearchOpen: (open: boolean) => void;
};

export const useWorkspaceStore = create<WorkspaceState>((set) => ({
  activeWorkspaceId: "ws-nexus",
  activeProjectId: "proj-platform",
  viewMode: "dashboard",
  searchOpen: false,
  setActiveProject: (activeProjectId) => set({ activeProjectId }),
  setViewMode: (viewMode) => set({ viewMode }),
  setSearchOpen: (searchOpen) => set({ searchOpen })
}));
