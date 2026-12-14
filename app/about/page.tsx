import type { Metadata } from "next";
import { StudioDetails } from "@/components/StudioDetails";
import { studio } from "@/lib/studio";

export const metadata: Metadata = {
  title: "About",
  description: `${studio.intro} Advertising and editorial clients, and contact.`,
};

export default function AboutPage() {
  return (
    <main className="about">
      <StudioDetails />
    </main>
  );
}
