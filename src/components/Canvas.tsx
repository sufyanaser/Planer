import { useCallback } from "react";
import { Excalidraw } from "@excalidraw/excalidraw";
import type { BinaryFiles } from "@excalidraw/excalidraw/types";
import type { ExcalidrawElement } from "@excalidraw/excalidraw/element/types";
import type { AppState } from "@excalidraw/excalidraw/types";
import type { PlanerBoard, PlanerTheme } from "../types";
import { usePlanerStore } from "../store/usePlanerStore";

interface CanvasProps {
  board: PlanerBoard;
  theme: PlanerTheme;
}

export function Canvas({ board, theme }: CanvasProps) {
  const updateBoardScene = usePlanerStore((state) => state.updateBoardScene);

  const handleChange = useCallback(
    (elements: readonly ExcalidrawElement[], appState: AppState, files: BinaryFiles) => {
      updateBoardScene(board.id, {
        elements,
        appState: {
          viewBackgroundColor: appState.viewBackgroundColor,
          gridSize: appState.gridSize,
          gridStep: appState.gridStep,
          gridModeEnabled: appState.gridModeEnabled,
          zoom: appState.zoom,
          scrollX: appState.scrollX,
          scrollY: appState.scrollY
        },
        files
      });
    },
    [board.id, updateBoardScene]
  );

  return (
    <div className="canvas-host">
      <Excalidraw
        key={board.id}
        initialData={board.scene}
        onChange={handleChange}
        theme={theme}
        name={board.name}
        UIOptions={{
          canvasActions: {
            loadScene: false,
            saveToActiveFile: false,
            toggleTheme: false
          }
        }}
      />
    </div>
  );
}
