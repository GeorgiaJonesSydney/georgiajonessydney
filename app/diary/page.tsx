import type { Metadata } from "next";
import { Diary } from "@/components/Diary";
import { StructuredData } from "@/components/StructuredData";
import { diary } from "@/lib/diary";
import { pageMetadata } from "@/lib/site";
import { diaryPage } from "@/lib/structuredData";
import { studio } from "@/lib/studio";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Diary",
    description: `The diary of photographer ${studio.name}: photographs and notes from Paris and London.`,
    path: "/diary",
  }),
  ...(diary.length === 0 ? { robots: { index: false, follow: true } } : {}),
};

export default function DiaryPage() {
  return (
    <>
      {diary.length > 0 ? <StructuredData data={diaryPage} /> : null}
      <Diary />
    </>
  );
}
