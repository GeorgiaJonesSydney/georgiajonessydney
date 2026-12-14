import content from "./content.json";

export const { gallery, homepage } = content;

export function pad(value: number) {
  return String(value).padStart(2, "0");
}
