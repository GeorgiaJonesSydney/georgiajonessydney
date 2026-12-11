import type { CSSProperties } from "react";
import { studio } from "@/lib/studio";

export type PreloaderPhase = "loading" | "leaving" | "done";

export function Preloader({
  progress,
  phase,
}: {
  progress: number;
  phase: PreloaderPhase;
}) {
  if (phase === "done") return null;

  return (
    <div className="preloader" data-phase={phase} aria-hidden="true">
      <span className="preloader-name" style={{ "--progress": progress.toFixed(3) } as CSSProperties}>
        {studio.name}
      </span>
    </div>
  );
}
