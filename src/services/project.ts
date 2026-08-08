import type { PlanerBoard, PlanerProject } from "../types";

export const createId = () => crypto.randomUUID();

export const createBoard = (name: string, order = 0): PlanerBoard => ({
  id: createId(),
  name,
  order,
  scene: {
    elements: [],
    appState: { viewBackgroundColor: "#f8f9fc" },
    files: {}
  }
});

export const createProject = (name: string): PlanerProject => {
  const now = new Date().toISOString();
  const board = createBoard("Overview");

  return {
    format: "planer",
    version: 1,
    id: createId(),
    name: name.trim() || "Untitled Project",
    createdAt: now,
    updatedAt: now,
    activeBoardId: board.id,
    settings: { theme: "light", gridEnabled: false },
    boards: [board]
  };
};
