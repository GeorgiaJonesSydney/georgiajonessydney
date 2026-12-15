import type { CSSProperties } from "react";
import { studio } from "@/lib/studio";

export type PreloaderPhase = "loading" | "done";

export function Preloader({ phase }: { phase: PreloaderPhase }) {
  if (phase === "done") return null;

  return (
    <div className="preloader" aria-hidden="true">
      <span className="preloader-name">
        {Array.from(studio.name, (letter, i) => (
          <span key={i} style={{ "--turn": i } as CSSProperties}>
            {letter}
          </span>
        ))}
      </span>
    </div>
  );
}
