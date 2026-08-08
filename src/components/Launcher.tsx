import { useState } from "react";
import { ArrowRight, Clock3, FolderOpen, Plus, Sparkles, Trash2 } from "lucide-react";
import { BrandMark } from "./BrandMark";
import { usePlanerStore } from "../store/usePlanerStore";

export function Launcher() {
  const [projectName, setProjectName] = useState("");
  const [showCreate, setShowCreate] = useState(false);
  const projects = usePlanerStore((state) => state.projects);
  const createProject = usePlanerStore((state) => state.createProject);
  const openProject = usePlanerStore((state) => state.openProject);
  const deleteProject = usePlanerStore((state) => state.deleteProject);

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    createProject(projectName);
  };

  return (
    <main className="launcher">
      <header className="launcher-header">
        <a className="brand" href="#" aria-label="Planer home">
          <BrandMark />
          <span>Planer</span>
        </a>
        <span className="version-badge">Local workspace · v0.1.0</span>
      </header>

      <section className="launcher-hero">
        <div className="eyebrow"><Sparkles size={14} /> Visual thinking, without the friction</div>
        <h1>Make complex ideas<br /><span>clear and connected.</span></h1>
        <p>Plan systems, map workflows, and explain projects on a focused canvas that stays on your device.</p>
        <button className="primary-button" onClick={() => setShowCreate(true)}>
          <Plus size={18} /> New project
        </button>
      </section>

      <section className="recent-section">
        <div className="section-heading">
          <div>
            <span className="section-kicker">Your workspace</span>
            <h2>Recent projects</h2>
          </div>
          <span className="project-count">{projects.length} {projects.length === 1 ? "project" : "projects"}</span>
        </div>

        <div className="project-grid">
          <button className="new-project-card" onClick={() => setShowCreate(true)}>
            <span className="new-card-icon"><Plus size={24} /></span>
            <strong>Start a new project</strong>
            <small>Blank canvas · ready instantly</small>
          </button>

          {projects.map((project) => (
            <article className="project-card" key={project.id}>
              <button className="project-open-area" onClick={() => openProject(project.id)}>
                <span className="project-thumbnail">
                  <span className="mini-node node-a" />
                  <span className="mini-line" />
                  <span className="mini-node node-b" />
                </span>
                <span className="project-info">
                  <strong>{project.name}</strong>
                  <small><Clock3 size={13} /> {formatRelativeDate(project.updatedAt)}</small>
                  <small><FolderOpen size={13} /> {project.boards.length} {project.boards.length === 1 ? "board" : "boards"}</small>
                </span>
                <ArrowRight className="open-arrow" size={18} />
              </button>
              <button
                className="icon-button delete-project"
                aria-label={`Delete ${project.name}`}
                onClick={() => {
                  if (window.confirm(`Delete “${project.name}” from this device?`)) deleteProject(project.id);
                }}
              >
                <Trash2 size={16} />
              </button>
            </article>
          ))}
        </div>
      </section>

      {showCreate && (
        <div className="modal-backdrop" role="presentation" onMouseDown={() => setShowCreate(false)}>
          <form className="create-dialog" onSubmit={submit} onMouseDown={(event) => event.stopPropagation()}>
            <span className="dialog-icon"><BrandMark /></span>
            <h2>Create a project</h2>
            <p>Give the workspace a clear name. You can rename it anytime.</p>
            <label htmlFor="project-name">Project name</label>
            <input
              autoFocus
              id="project-name"
              value={projectName}
              onChange={(event) => setProjectName(event.target.value)}
              placeholder="e.g. NAS APP Architecture"
              maxLength={80}
            />
            <div className="dialog-actions">
              <button type="button" className="secondary-button" onClick={() => setShowCreate(false)}>Cancel</button>
              <button type="submit" className="primary-button">Create project <ArrowRight size={17} /></button>
            </div>
          </form>
        </div>
      )}
    </main>
  );
}

function formatRelativeDate(iso: string) {
  const date = new Date(iso);
  const seconds = Math.round((date.getTime() - Date.now()) / 1000);
  const formatter = new Intl.RelativeTimeFormat(undefined, { numeric: "auto" });
  if (Math.abs(seconds) < 60) return "just now";
  const minutes = Math.round(seconds / 60);
  if (Math.abs(minutes) < 60) return formatter.format(minutes, "minute");
  const hours = Math.round(minutes / 60);
  if (Math.abs(hours) < 24) return formatter.format(hours, "hour");
  return formatter.format(Math.round(hours / 24), "day");
}
