"use client";

import Link from "next/link";
import { useRef, useState, type MouseEvent, type PointerEvent } from "react";
import { Opening, type OpeningPhase } from "@/components/Opening";
import { useMountEffect } from "@/hooks/useMountEffect";
import { markEntered, shouldShowOpening, todaysPhotoIndex } from "@/lib/opening";
import { studio } from "@/lib/studio";
import { homepage, pad } from "@/lib/work";

const cutEveryMs = 170;
const holdFirstFrameForMs = 500;
const fadeMs = 700;

export function Hero() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const stageRef = useRef<HTMLAnchorElement>(null);
  const loaded = useRef(new Set<number>());
  const pausedRef = useRef(false);
  const heldRef = useRef(false);
  const indexRef = useRef(0);
  const [phase, setPhase] = useState<OpeningPhase>(() => (shouldShowOpening() ? "open" : "done"));
  const timers = useRef<number[]>([]);

  function later(callback: () => void, delay: number) {
    timers.current.push(window.setTimeout(callback, delay));
  }

  function startFlash(delay: number) {
    later(() => {
      timers.current.push(
        window.setInterval(() => {
          if (pausedRef.current || heldRef.current || document.hidden) return;
          setIndex((current) => {
            const next = nextLoaded(current, loaded.current);
            indexRef.current = next;
            return next;
          });
        }, cutEveryMs),
      );
    }, delay);
  }

  function enter() {
    if (phase !== "open") return;
    markEntered();
    indexRef.current = todaysPhotoIndex();
    setIndex(indexRef.current);
    setPhase("leaving");
    later(() => setPhase("done"), fadeMs);
    startFlash(fadeMs + holdFirstFrameForMs);
  }

  function overPhoto(event: MouseEvent<HTMLAnchorElement> | PointerEvent<HTMLAnchorElement>) {
    const box = event.currentTarget.getBoundingClientRect();
    const frame = homepage[indexRef.current];
    const ratio = frame.width / frame.height;
    const width = Math.min(box.width, box.height * ratio);
    const height = width / ratio;
    const left = box.left + (box.width - width) / 2;
    const top = box.top + (box.height - height) / 2;
    return (
      event.clientX >= left &&
      event.clientX <= left + width &&
      event.clientY >= top &&
      event.clientY <= top + height
    );
  }

  function trackHover(event: PointerEvent<HTMLAnchorElement>) {
    if (event.pointerType !== "mouse") return;
    const over = overPhoto(event);
    heldRef.current = over;
    event.currentTarget.dataset.over = String(over);
  }

  function togglePause() {
    pausedRef.current = !pausedRef.current;
    setPaused(pausedRef.current);
  }

  useMountEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      pausedRef.current = true;
      setPaused(true);
    }

    if (phase === "done") startFlash(holdFirstFrameForMs);

    stageRef.current?.querySelectorAll("img").forEach((img, i) => {
      if (img.complete && img.naturalWidth > 0) loaded.current.add(i);
    });

    const pending = timers.current;
    return () => pending.forEach((id) => window.clearTimeout(id));
  });

  const number = pad(homepage[index].number);

  return (
    <section className="hero" aria-label="Selected photographs">
      <h1 className="visually-hidden">{studio.intro}</h1>

      <Link
        ref={stageRef}
        href={`/gallery#${number}`}
        className="flash"
        aria-label={`Photograph ${number}, open in the gallery`}
        data-over="false"
        onPointerMove={trackHover}
        onPointerLeave={(event) => {
          heldRef.current = false;
          event.currentTarget.dataset.over = "false";
        }}
        onClick={(event) => {
          if (!overPhoto(event)) event.preventDefault();
        }}
      >
        {homepage.map((frame, i) => (
          <img
            key={frame.id}
            src={frame.large}
            srcSet={frame.srcSet}
            sizes="(orientation: landscape) 50vh, 80vw"
            width={frame.width}
            height={frame.height}
            alt={i === index ? frame.alt : ""}
            decoding="async"
            fetchPriority={i === 0 ? "high" : "low"}
            data-on={i === index}
            onLoad={() => loaded.current.add(i)}
          />
        ))}
      </Link>

      <div className="hero-foot">
        <button type="button" className="hero-pause" onClick={togglePause} aria-pressed={paused}>
          {paused ? "Play" : "Pause"}
        </button>
      </div>

      <Opening phase={phase} onEnter={enter} />
    </section>
  );
}

function nextLoaded(current: number, loaded: Set<number>) {
  for (let offset = 1; offset <= homepage.length; offset++) {
    const candidate = (current + offset) % homepage.length;
    if (loaded.has(candidate)) return candidate;
  }
  return current;
}
