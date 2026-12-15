import type { Metadata } from "next";
import { Hero } from "@/components/Hero";
import { pageMetadata } from "@/lib/site";
import { studio } from "@/lib/studio";

export const metadata: Metadata = pageMetadata({
  title: `${studio.name}, photographer in Paris and London`,
  description: studio.description,
  path: "/",
});

export default function Home() {
  return (
    <main>
      <Hero />
    </main>
  );
}
