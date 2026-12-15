import type { Metadata } from "next";
import { Gallery } from "@/components/Gallery";
import { StructuredData } from "@/components/StructuredData";
import { pageMetadata } from "@/lib/site";
import { galleryPage } from "@/lib/structuredData";
import { studio } from "@/lib/studio";

export const metadata: Metadata = pageMetadata({
  title: "Fashion and portrait photography",
  description: `Fashion, portrait and editorial photographs by ${studio.name}, a photographer in Paris and London.`,
  path: "/gallery",
});

export default function GalleryPage() {
  return (
    <>
      <StructuredData data={galleryPage} />
      <Gallery />
    </>
  );
}
