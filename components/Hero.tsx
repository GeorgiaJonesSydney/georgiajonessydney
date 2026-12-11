"use client";

import Link from "next/link";
import { useRef, useState, type MouseEvent, type PointerEvent } from "react";
import { Preloader, type PreloaderPhase } from "@/components/Preloader";
import { useMountEffect } from "@/hooks/useMountEffect";
import { preloaderSeenKey } from "@/lib/preloader";
import { studio } from "@/lib/studio";
import { creditFor, flash, pad, src, srcSet } from "@/lib/work";

const cutEveryMs = 340;
const holdFirstFrameForMs = 1100;
const framesBeforeReveal = 8;
const preloaderTimeoutMs = 6000;
const writeFinishMs = 550;
const flyMs = 900;

export function Hero() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const stageRef = useRef<HTMLAnchorElement>(null);
  const loaded = useRef(new Set<number>());
  const pausedRef = useRef(false);
  const heldRef = useRef(false);
  const indexRef = useRef(0);
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState<PreloaderPhase>("loading");
  const phaseRef = useRef<PreloaderPhase>("loading");
  const logoRef = useRef<HTMLImageElement>(null);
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

  function markLoaded(i: number) {
    loaded.current.add(i);
    if (phaseRef.current !== "loading") return;
    const ready = flash.slice(0, framesBeforeReveal).filter((_, k) => loaded.current.has(k)).length;
    setProgress(ready / framesBeforeReveal);
    if (ready >= framesBeforeReveal) reveal();
  }

  function reveal() {
    if (phaseRef.current !== "loading") return;
    phaseRef.current = "leaving";
    setProgress(1);
    try {
      sessionStorage.setItem(preloaderSeenKey, "1");
    } catch {}
    later(() => {
      const logo = logoRef.current;
      const target = document.querySelector(".site-name img");
      if (logo && target) {
        const from = logo.getBoundingClientRect();
        const to = target.getBoundingClientRect();
        logo.style.transform = `translate(${to.left - from.left}px, ${to.top - from.top}px) scale(${to.width / from.width})`;
      }
      setPhase("leaving");
      later(() => {
        phaseRef.current = "done";
        setPhase("done");
        startFlash(holdFirstFrameForMs / 2);
      }, flyMs);
    }, writeFinishMs);
  }

  function overPhoto(event: MouseEvent<HTMLAnchorElement> | PointerEvent<HTMLAnchorElement>) {
    const box = event.currentTarget.getBoundingClientRect();
    const frame = flash[indexRef.current];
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

    if ("preloaded" in document.documentElement.dataset) {
      phaseRef.current = "done";
      setPhase("done");
      startFlash(holdFirstFrameForMs);
    } else {
      later(reveal, preloaderTimeoutMs);
    }

    stageRef.current?.querySelectorAll("img").forEach((img, i) => {
      if (img.complete && img.naturalWidth > 0) markLoaded(i);
    });

    const pending = timers.current;
    return () => pending.forEach((id) => window.clearTimeout(id));
  });

  const number = pad(index + 1);

  return (
    <section className="hero" aria-label="Selected photographs">
      <h1 className="visually-hidden">
        {studio.name}, {studio.role.toLowerCase()}, {studio.based}
      </h1>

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
        {flash.map((frame, i) => (
          <img
            key={frame.id}
            src={src(frame.id)}
            srcSet={srcSet(frame.id)}
            sizes="(orientation: landscape) 50vh, 80vw"
            width={frame.width}
            height={frame.height}
            alt={i === index ? frame.alt : ""}
            decoding="async"
            fetchPriority={i === 0 ? "high" : "low"}
            data-on={i === index}
            onLoad={() => markLoaded(i)}
          />
        ))}
      </Link>

      <div className="hero-foot">
        <p className="hero-caption">
          {number}. {creditFor(flash[index].id)}
        </p>
        <button type="button" className="hero-pause" onClick={togglePause} aria-pressed={paused}>
          {paused ? "Play" : "Pause"}
        </button>
      </div>

      <Preloader progress={progress} phase={phase} logoRef={logoRef} />
    </section>
  );
}

function nextLoaded(current: number, loaded: Set<number>) {
  for (let offset = 1; offset <= flash.length; offset++) {
    const candidate = (current + offset) % flash.length;
    if (loaded.has(candidate)) return candidate;
  }
  return current;
}
