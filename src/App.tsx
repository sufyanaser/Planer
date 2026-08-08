import { useEffect } from "react";
import { Launcher } from "./components/Launcher";
import { Workspace } from "./components/Workspace";
import { usePlanerStore } from "./store/usePlanerStore";

export function App() {
  const view = usePlanerStore((state) => state.view);
  const hydrated = usePlanerStore((state) => state.hydrated);
  const hydrate = usePlanerStore((state) => state.hydrate);

  useEffect(() => {
    void hydrate();
  }, [hydrate]);

  if (!hydrated) return <div className="app-loading">Loading Planer…</div>;
  return view === "workspace" ? <Workspace /> : <Launcher />;
}
