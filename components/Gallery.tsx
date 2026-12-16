"use client";

import { useRef, useState, type CSSProperties } from "react";
import { useMountEffect } from "@/hooks/useMountEffect";
import { studio } from "@/lib/studio";
import { gallery, pad } from "@/lib/work";

const scales = [1.45, 1, 0.75, 1, 1.45, 0.75, 1, 0.75];
const swipeDistance = 40;
const total = gallery.length;

function wrap(index: number) {
  return (index + total) % total;
}

function indexFromHash(hash: string) {
  const number = Number.parseInt(hash.replace("#", ""), 10);
  return Number.isInteger(number) && number >= 1 && number <= total ? number - 1 : null;
}

function othersFor(index: number) {
  const { client } = gallery[index];
  if (!client) return [];
  return gallery.flatMap((photo, i) => (i !== index && photo.client === client ? [{ photo, index: i }] : []));
}

function lockScroll(locked: boolean) {
  document.documentElement.style.overflow = locked ? "hidden" : "";
}

export function Gallery() {
  const [open, setOpen] = useState<number | null>(null);
  const openRef = useRef<number | null>(null);
  const pressX = useRef<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  function show(index: number | null) {
    openRef.current = index;
    setOpen(index);
    lockScroll(index !== null);
    const url = index === null ? window.location.pathname : `#${pad(index + 1)}`;
    window.history.replaceState(null, "", url);
  }

  function step(direction: 1 | -1) {
    if (openRef.current !== null) show(wrap(openRef.current + direction));
  }

  useMountEffect(() => {
    const fromHash = indexFromHash(window.location.hash);
    if (fromHash !== null) show(fromHash);

    const onKey = (event: KeyboardEvent) => {
      if (openRef.current === null || event.altKey || event.metaKey || event.ctrlKey) return;
      if (event.key === "Escape") show(null);
      if (event.key === "ArrowRight") step(1);
      if (event.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      lockScroll(false);
    };
  });

  const viewing = open === null ? null : gallery[open];
  const others = open === null ? [] : othersFor(open);

  return (
    <main className="gallery">
      <h1 className="visually-hidden">Fashion and portrait photography by {studio.name}</h1>

      <ol className="sheet">
        {gallery.map((frame, i) => (
          <li
            key={frame.id}
            className="sheet-item"
            style={
              {
                "--ratio": (frame.width / frame.height).toFixed(4),
                "--grow": ((frame.width / frame.height) * scales[i % scales.length]).toFixed(4),
              } as CSSProperties
            }
          >
            <button type="button" onClick={() => show(i)}>
              <img
                src={frame.small}
                width={frame.width}
                height={frame.height}
                alt={frame.alt}
                loading={i < 8 ? "eager" : "lazy"}
                decoding="async"
              />
              <span className="sheet-caption">
                {pad(i + 1)}. {frame.credit}
              </span>
            </button>
          </li>
        ))}
      </ol>

      {viewing && open !== null ? (
        <div className="viewer" role="dialog" aria-modal="true" aria-label={`Photograph ${pad(open + 1)}`}>
          <div className="viewer-bar">
            <p>
              {pad(open + 1)}. {viewing.credit}
            </p>
            <span className="viewer-controls">
              <button type="button" onClick={() => step(-1)}>
                Previous
              </button>
              <button type="button" onClick={() => step(1)}>
                Next
              </button>
              <button ref={closeRef} type="button" onClick={() => show(null)} autoFocus>
                Close
              </button>
            </span>
          </div>
          <div key={viewing.id} className="viewer-scroll" data-related={others.length > 0}>
            <div
              className="viewer-stage"
              onPointerDown={(event) => {
                pressX.current = event.clientX;
              }}
              onPointerUp={(event) => {
                if (pressX.current === null) return;
                const travelled = event.clientX - pressX.current;
                pressX.current = null;
                if (Math.abs(travelled) > swipeDistance) step(travelled < 0 ? 1 : -1);
              }}
            >
              <img
                src={viewing.large}
                srcSet={viewing.srcSet}
                sizes="(orientation: landscape) 70vh, 96vw"
                width={viewing.width}
                height={viewing.height}
                alt={viewing.alt}
                decoding="async"
              />
            </div>
            {others.length > 0 ? (
              <section className="related">
                <h2>More from {viewing.client}</h2>
                <ul>
                  {others.map(({ photo, index }) => (
                    <li key={photo.id}>
                      <button
                        type="button"
                        onClick={() => {
                          show(index);
                          closeRef.current?.focus();
                        }}
                      >
                        <img src={photo.small} width={photo.width} height={photo.height} alt={photo.alt} decoding="async" />
                      </button>
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}
          </div>
        </div>
      ) : null}
    </main>
  );
}
