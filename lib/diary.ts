import content from "./content.json";

type DiaryPhoto = {
  id: string;
  width: number;
  height: number;
  alt: string;
  large: string;
  srcSet: string;
};

type DiaryPost = {
  id: string;
  date: string;
  text: string;
  photos: DiaryPhoto[];
};

export const diary: DiaryPost[] = content.diary;

const dateFormat = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

export function readableDate(date: string) {
  return dateFormat.format(new Date(date));
}
