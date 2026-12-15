import type { Metadata } from "next";
import { StructuredData } from "@/components/StructuredData";
import { StudioDetails } from "@/components/StudioDetails";
import { pageMetadata } from "@/lib/site";
import { aboutPage } from "@/lib/structuredData";
import { studio } from "@/lib/studio";

export const metadata: Metadata = pageMetadata({
  title: "About and contact",
  description: `${studio.intro} See selected advertising and editorial clients, and get in touch to commission work.`,
  path: "/about",
});

export default function AboutPage() {
  return (
    <main className="about">
      <StructuredData data={aboutPage} />
      <StudioDetails />
    </main>
  );
}
