import { useSyncExternalStore, type CSSProperties } from "react";
import { todaysPhotoIndex } from "@/lib/opening";
import { studio } from "@/lib/studio";
import { homepage } from "@/lib/work";

export type OpeningPhase = "open" | "leaving" | "done";

const subscribeToNothing = () => () => {};
const unknownOnServer = () => null;

export function Opening({ phase, onEnter }: { phase: OpeningPhase; onEnter: () => void }) {
  const today = useSyncExternalStore(subscribeToNothing, todaysPhotoIndex, unknownOnServer);

  if (phase === "done") return null;

  const photo = today === null ? null : homepage[today];

  return (
    <button type="button" className="opening" data-phase={phase} onClick={onEnter} aria-label={`Enter ${studio.name}`}>
      {photo ? (
        <span
          className="opening-photo"
          style={{ "--ratio": (photo.width / photo.height).toFixed(4) } as CSSProperties}
        >
          <img
            src={photo.large}
            srcSet={photo.srcSet}
            sizes={`min(100vw, ${((photo.width / photo.height) * 100).toFixed(1)}vh)`}
            width={photo.width}
            height={photo.height}
            alt=""
            fetchPriority="high"
          />
          <span className="opening-name">{studio.name}</span>
        </span>
      ) : null}
    </button>
  );
}
