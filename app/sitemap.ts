import type { MetadataRoute } from "next";
import { diary } from "@/lib/diary";
import { absolute } from "@/lib/site";
import { updated } from "@/lib/studio";
import { gallery, homepage } from "@/lib/work";

export const dynamic = "force-static";

const imagesOf = (photos: { large: string }[]) => photos.map((photo) => absolute(photo.large));

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: absolute("/"), lastModified: updated.gallery, images: imagesOf(homepage) },
    { url: absolute("/gallery"), lastModified: updated.gallery, images: imagesOf(gallery) },
    ...(diary.length > 0
      ? [
          {
            url: absolute("/diary"),
            lastModified: updated.diary,
            images: imagesOf(diary.flatMap((post) => post.photos)),
          },
        ]
      : []),
    { url: absolute("/about"), lastModified: updated.about },
  ];
}
