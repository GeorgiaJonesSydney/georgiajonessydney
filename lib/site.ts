import type { Metadata } from "next";
import { studio } from "./studio";

export const siteUrl = "https://georgiasjones.com";

const shareImage = {
  url: "/images/georgia-jones.png",
  width: 1200,
  height: 630,
  alt: studio.name,
};

export function absolute(path: string) {
  return new URL(path, siteUrl).toString();
}

export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const fullTitle = title.startsWith(studio.name) ? title : `${title}, ${studio.name}`;
  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: studio.name,
      locale: "en_GB",
      url: path,
      title: fullTitle,
      description,
      images: [shareImage],
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [shareImage] },
  };
}
