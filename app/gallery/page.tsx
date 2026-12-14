import type { Metadata } from "next";
import { Gallery } from "@/components/Gallery";
import { studio } from "@/lib/studio";

export const metadata: Metadata = {
  title: "Gallery",
  description: `Fashion and portrait photographs by ${studio.name}.`,
};

export default function GalleryPage() {
  return <Gallery />;
}
