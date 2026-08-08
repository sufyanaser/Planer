import { create } from "zustand";
import { createBoard, createProject } from "../services/project";
import { loadProjects, saveProjects } from "../services/persistence";
import type { BoardScene, PlanerProject, PlanerTheme } from "../types";

type View = "launcher" | "workspace";

interface PlanerState {
  projects: PlanerProject[];
  activeProjectId: string | null;
  view: View;
  hydrated: boolean;
  hydrate: () => Promise<void>;
  createProject: (name: string) => void;
  openProject: (projectId: string) => void;
  closeProject: () => void;
  deleteProject: (projectId: string) => void;
  renameProject: (name: string) => void;
  setTheme: (theme: PlanerTheme) => void;
  setActiveBoard: (boardId: string) => void;
  addBoard: () => void;
  renameBoard: (boardId: string, name: string) => void;
  duplicateBoard: (boardId: string) => void;
  deleteBoard: (boardId: string) => void;
  updateBoardScene: (boardId: string, scene: BoardScene) => void;
}

let saveTimer: number | undefined;

const persistSoon = (projects: PlanerProject[]) => {
  window.clearTimeout(saveTimer);
  saveTimer = window.setTimeout(() => void saveProjects(projects), 350);
};

const updateActiveProject = (
  state: PlanerState,
  updater: (project: PlanerProject) => PlanerProject
) => {
  if (!state.activeProjectId) return state.projects;
  const projects = state.projects.map((project) =>
    project.id === state.activeProjectId
      ? { ...updater(project), updatedAt: new Date().toISOString() }
      : project
  );
  persistSoon(projects);
  return projects;
};

export const usePlanerStore = create<PlanerState>((set) => ({
  projects: [],
  activeProjectId: null,
  view: "launcher",
  hydrated: false,

  hydrate: async () => {
    const projects = await loadProjects();
    set({ projects, hydrated: true });
  },

  createProject: (name) =>
    set((state) => {
      const project = createProject(name);
      const projects = [project, ...state.projects];
      void saveProjects(projects);
      return { projects, activeProjectId: project.id, view: "workspace" };
    }),

  openProject: (projectId) => set({ activeProjectId: projectId, view: "workspace" }),
  closeProject: () => set({ activeProjectId: null, view: "launcher" }),

  deleteProject: (projectId) =>
    set((state) => {
      const projects = state.projects.filter((project) => project.id !== projectId);
      void saveProjects(projects);
      return { projects };
    }),

  renameProject: (name) =>
    set((state) => ({
      projects: updateActiveProject(state, (project) => ({
        ...project,
        name: name.trim() || project.name
      }))
    })),

  setTheme: (theme) =>
    set((state) => ({
      projects: updateActiveProject(state, (project) => ({
        ...project,
        settings: { ...project.settings, theme }
      }))
    })),

  setActiveBoard: (boardId) =>
    set((state) => ({
      projects: updateActiveProject(state, (project) => ({ ...project, activeBoardId: boardId }))
    })),

  addBoard: () =>
    set((state) => ({
      projects: updateActiveProject(state, (project) => {
        const board = createBoard(`Board ${project.boards.length + 1}`, project.boards.length);
        return { ...project, activeBoardId: board.id, boards: [...project.boards, board] };
      })
    })),

  renameBoard: (boardId, name) =>
    set((state) => ({
      projects: updateActiveProject(state, (project) => ({
        ...project,
        boards: project.boards.map((board) =>
          board.id === boardId ? { ...board, name: name.trim() || board.name } : board
        )
      }))
    })),

  duplicateBoard: (boardId) =>
    set((state) => ({
      projects: updateActiveProject(state, (project) => {
        const source = project.boards.find((board) => board.id === boardId);
        if (!source) return project;
        const board = {
          ...source,
          id: crypto.randomUUID(),
          name: `${source.name} Copy`,
          order: project.boards.length,
          scene: structuredClone(source.scene)
        };
        return { ...project, activeBoardId: board.id, boards: [...project.boards, board] };
      })
    })),

  deleteBoard: (boardId) =>
    set((state) => ({
      projects: updateActiveProject(state, (project) => {
        if (project.boards.length === 1) return project;
        const boards = project.boards
          .filter((board) => board.id !== boardId)
          .map((board, order) => ({ ...board, order }));
        return {
          ...project,
          boards,
          activeBoardId: project.activeBoardId === boardId ? boards[0].id : project.activeBoardId
        };
      })
    })),

  updateBoardScene: (boardId, scene) =>
    set((state) => ({
      projects: updateActiveProject(state, (project) => ({
        ...project,
        boards: project.boards.map((board) =>
          board.id === boardId ? { ...board, scene } : board
        )
      }))
    }))
}));
