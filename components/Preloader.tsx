import type { CSSProperties, RefObject } from "react";

export type PreloaderPhase = "loading" | "leaving" | "done";

export function Preloader({
  progress,
  phase,
  logoRef,
}: {
  progress: number;
  phase: PreloaderPhase;
  logoRef: RefObject<HTMLImageElement | null>;
}) {
  if (phase === "done") return null;

  return (
    <div className="preloader" data-phase={phase} aria-hidden="true">
      <span className="preloader-paper" />
      <img
        ref={logoRef}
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
