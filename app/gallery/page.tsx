import type { Metadata } from "next";
import { Gallery } from "@/components/Gallery";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Fashion and portrait photographs by Georgia Jones.",
};

export default function GalleryPage() {
  return <Gallery />;
}
