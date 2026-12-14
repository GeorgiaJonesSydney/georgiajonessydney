import { studio } from "@/lib/studio";

export type PreloaderPhase = "loading" | "leaving" | "done";

export function Preloader({ phase }: { phase: PreloaderPhase }) {
  if (phase === "done") return null;

  return (
    <div className="preloader" data-phase={phase} aria-hidden="true">
      <span className="preloader-name">{studio.name}</span>
    </div>
  );
}
