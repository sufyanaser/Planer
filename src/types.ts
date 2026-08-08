import type { AppState, BinaryFiles } from "@excalidraw/excalidraw/types";
import type { ExcalidrawElement } from "@excalidraw/excalidraw/element/types";

export type PlanerTheme = "light" | "dark";

export interface BoardScene {
  elements: readonly ExcalidrawElement[];
  appState: Partial<AppState>;
  files: BinaryFiles;
}

export interface PlanerBoard {
  id: string;
  name: string;
  order: number;
  scene: BoardScene;
}

export interface PlanerProject {
  format: "planer";
  version: 1;
  id: string;
  name: string;
  createdAt: string;
  updatedAt: string;
  activeBoardId: string;
  settings: {
    theme: PlanerTheme;
    gridEnabled: boolean;
  };
  boards: PlanerBoard[];
}
