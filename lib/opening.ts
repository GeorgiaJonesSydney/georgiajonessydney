import { homepage } from "./work";

const dayMs = 24 * 60 * 60 * 1000;

let entered = false;

export function todaysPhotoIndex() {
  return Math.floor(Date.now() / dayMs) % homepage.length;
}

function landedOnHomepage() {
  const [visit] = performance.getEntriesByType("navigation");
  return !visit || new URL(visit.name).pathname === "/";
}

export function shouldShowOpening() {
  if (typeof window === "undefined") return true;
  return !entered && landedOnHomepage();
}

export function markEntered() {
  entered = true;
}
