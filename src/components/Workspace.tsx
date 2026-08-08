import { ChevronLeft, Download, FileJson, Moon, MoreHorizontal, Sun } from "lucide-react";
import { BoardBar } from "./BoardBar";
import { BrandMark } from "./BrandMark";
import { Canvas } from "./Canvas";
import { downloadJson, safeFilename } from "../services/persistence";
import { usePlanerStore } from "../store/usePlanerStore";

export function Workspace() {
  const activeProjectId = usePlanerStore((state) => state.activeProjectId);
  const project = usePlanerStore((state) => state.projects.find((item) => item.id === activeProjectId));
  const closeProject = usePlanerStore((state) => state.closeProject);
  const renameProject = usePlanerStore((state) => state.renameProject);
  const setTheme = usePlanerStore((state) => state.setTheme);

  if (!project) {
    closeProject();
    return null;
  }

  const board = project.boards.find((item) => item.id === project.activeBoardId) ?? project.boards[0];
  const filename = safeFilename(project.name);

  return (
    <main className="workspace" data-theme={project.settings.theme}>
      <header className="workspace-topbar">
        <div className="workspace-left">
          <button className="icon-button back-button" onClick={closeProject} aria-label="Back to projects"><ChevronLeft size={19} /></button>
          <a className="brand compact" href="#" onClick={(event) => { event.preventDefault(); closeProject(); }}>
            <BrandMark /><span>Planer</span>
          </a>
          <span className="topbar-divider" />
          <button
            className="project-title-button"
            onClick={() => {
              const name = window.prompt("Rename project", project.name);
              if (name) renameProject(name);
            }}
          >
            <strong>{project.name}</strong><span>/</span><span>{board.name}</span>
          </button>
        </div>

        <div className="workspace-actions">
          <button
            className="icon-button"
            onClick={() => setTheme(project.settings.theme === "light" ? "dark" : "light")}
            aria-label="Toggle appearance"
          >
            {project.settings.theme === "light" ? <Moon size={18} /> : <Sun size={18} />}
          </button>
          <details className="export-menu">
            <summary className="export-button"><Download size={17} /> Export</summary>
            <div className="menu-popover">
              <button onClick={() => downloadJson(`${filename}.planer`, project)}><BrandMark /> Planer project</button>
              <button onClick={() => downloadJson(`${safeFilename(board.name)}.excalidraw`, {
                type: "excalidraw",
                version: 2,
                source: "planer",
                elements: board.scene.elements,
                appState: board.scene.appState,
                files: board.scene.files
              })}><FileJson size={16} /> Excalidraw file</button>
            </div>
          </details>
          <button className="icon-button" aria-label="More options"><MoreHorizontal size={19} /></button>
        </div>
      </header>

      <Canvas board={board} theme={project.settings.theme} />
      <BoardBar project={project} />
    </main>
  );
}
