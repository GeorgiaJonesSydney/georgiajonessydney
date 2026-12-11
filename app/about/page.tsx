import type { Metadata } from "next";
import { StudioDetails } from "@/components/StudioDetails";

export const metadata: Metadata = {
  title: "About",
  description: "About and contact for Georgia Jones, photographer in Paris and London, and see her advertising and editorial clients.",
};

export default function AboutPage() {
  return (
    <main className="about">
      <StudioDetails />
    </main>
  );
}
