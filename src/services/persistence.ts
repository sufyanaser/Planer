import type { PlanerProject } from "../types";

const DB_NAME = "planer-local";
const DB_VERSION = 1;
const STORE_NAME = "workspace";
const PROJECTS_KEY = "projects.v1";
const LEGACY_STORAGE_KEY = "planer.projects.v1";

export async function loadProjects(): Promise<PlanerProject[]> {
  try {
    const database = await openDatabase();
    const stored = await new Promise<unknown>((resolve, reject) => {
      const request = database.transaction(STORE_NAME, "readonly").objectStore(STORE_NAME).get(PROJECTS_KEY);
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
    if (Array.isArray(stored)) return stored.filter(isPlanerProject);
  } catch {
    // Fall through to the localStorage migration path.
  }

  const legacy = localStorage.getItem(LEGACY_STORAGE_KEY);
  if (!legacy) return [];
  try {
    const parsed: unknown = JSON.parse(legacy);
    const projects = Array.isArray(parsed) ? parsed.filter(isPlanerProject) : [];
    if (projects.length) void saveProjects(projects);
    return projects;
  } catch {
    return [];
  }
}

export async function saveProjects(projects: PlanerProject[]) {
  const database = await openDatabase();
  await new Promise<void>((resolve, reject) => {
    const transaction = database.transaction(STORE_NAME, "readwrite");
    transaction.objectStore(STORE_NAME).put(projects, PROJECTS_KEY);
    transaction.oncomplete = () => resolve();
    transaction.onerror = () => reject(transaction.error);
    transaction.onabort = () => reject(transaction.error);
  });
}

function openDatabase() {
  return new Promise<IDBDatabase>((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      if (!request.result.objectStoreNames.contains(STORE_NAME)) {
        request.result.createObjectStore(STORE_NAME);
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

function isPlanerProject(value: unknown): value is PlanerProject {
  if (!value || typeof value !== "object") return false;
  const project = value as Partial<PlanerProject>;
  return (
    project.format === "planer" &&
    project.version === 1 &&
    typeof project.id === "string" &&
    typeof project.name === "string" &&
    Array.isArray(project.boards)
  );
}

export function downloadJson(filename: string, data: unknown) {
  const blob = new Blob([JSON.stringify(data, null, 2)], {
    type: "application/json;charset=utf-8"
  });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  anchor.click();
  URL.revokeObjectURL(url);
}

export function safeFilename(value: string) {
  return value.trim().replace(/[<>:"/\\|?*]+/g, "-").replace(/\s+/g, " ") || "Untitled";
}
