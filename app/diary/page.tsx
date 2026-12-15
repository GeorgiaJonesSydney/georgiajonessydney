import type { Metadata } from "next";
import { Diary } from "@/components/Diary";
import { studio } from "@/lib/studio";

export const metadata: Metadata = {
  title: "Diary",
  description: `Photographs and notes by ${studio.name}.`,
};

export default function DiaryPage() {
  return <Diary />;
}
