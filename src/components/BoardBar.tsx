import { Copy, MoreHorizontal, Plus, Trash2 } from "lucide-react";
import type { PlanerProject } from "../types";
import { usePlanerStore } from "../store/usePlanerStore";

export function BoardBar({ project }: { project: PlanerProject }) {
  const setActiveBoard = usePlanerStore((state) => state.setActiveBoard);
  const addBoard = usePlanerStore((state) => state.addBoard);
  const renameBoard = usePlanerStore((state) => state.renameBoard);
  const duplicateBoard = usePlanerStore((state) => state.duplicateBoard);
  const deleteBoard = usePlanerStore((state) => state.deleteBoard);

  return (
    <footer className="board-bar">
      <span className="board-label">Boards</span>
      <div className="board-tabs">
        {project.boards.map((board) => (
          <div className={`board-tab-wrap ${board.id === project.activeBoardId ? "active" : ""}`} key={board.id}>
            <button className="board-tab" onClick={() => setActiveBoard(board.id)} onDoubleClick={() => {
              const name = window.prompt("Rename board", board.name);
              if (name) renameBoard(board.id, name);
            }}>
              {board.name}
            </button>
            {board.id === project.activeBoardId && (
              <details className="board-menu">
                <summary aria-label="Board actions"><MoreHorizontal size={15} /></summary>
                <div className="menu-popover board-menu-popover">
                  <button onClick={() => duplicateBoard(board.id)}><Copy size={15} /> Duplicate</button>
                  <button
                    className="danger-item"
                    disabled={project.boards.length === 1}
                    onClick={() => deleteBoard(board.id)}
                  ><Trash2 size={15} /> Delete</button>
                </div>
              </details>
            )}
          </div>
        ))}
        <button className="add-board" onClick={addBoard} aria-label="Add board"><Plus size={17} /></button>
      </div>
      <span className="autosave-status"><span /> Saved locally</span>
    </footer>
  );
}
