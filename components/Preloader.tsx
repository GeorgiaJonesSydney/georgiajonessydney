import type { CSSProperties } from "react";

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
      <img
        className="preloader-logo"
        src="/images/brand/georgia.svg"
        alt=""
        width={1885}
        height={500}
        style={{ "--progress": progress.toFixed(3) } as CSSProperties}
      />
    </div>
  );
}
