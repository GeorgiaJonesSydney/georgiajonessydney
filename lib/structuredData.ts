import { diary } from "./diary";
import { absolute, siteUrl } from "./site";
import { studio } from "./studio";
import { gallery } from "./work";

const personId = `${siteUrl}/#person`;
const websiteId = `${siteUrl}/#website`;
const person = { "@id": personId };

export const siteGraph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": personId,
      name: studio.name,
      jobTitle: "Photographer",
      description: studio.intro,
      url: absolute("/"),
      email: studio.email,
      ...(studio.instagram
        ? {
            alternateName: studio.instagram,
            sameAs: [`https://www.instagram.com/${studio.instagram}/`],
          }
        : {}),
    },
    {
      "@type": "WebSite",
      "@id": websiteId,
      name: studio.name,
      url: absolute("/"),
      inLanguage: "en",
      publisher: person,
    },
  ],
};

export const aboutPage = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: absolute("/about"),
  isPartOf: { "@id": websiteId },
  mainEntity: person,
};

export const galleryPage = {
  "@context": "https://schema.org",
  "@type": "ImageGallery",
  name: `Photographs by ${studio.name}`,
  url: absolute("/gallery"),
  isPartOf: { "@id": websiteId },
  author: person,
  image: gallery.map((photo) => ({
    "@type": "ImageObject",
    contentUrl: absolute(photo.large),
    description: photo.alt,
    creditText: studio.name,
    copyrightNotice: studio.name,
    creator: { "@type": "Person", "@id": personId, name: studio.name },
  })),
};

export const diaryPage = {
  "@context": "https://schema.org",
  "@type": "Blog",
  name: `${studio.name}, diary`,
  url: absolute("/diary"),
  isPartOf: { "@id": websiteId },
  author: person,
  blogPost: diary.map((post) => ({
    "@type": "BlogPosting",
    headline: (post.text || `Photographs by ${studio.name}`).replace(/\s+/g, " ").slice(0, 110),
    datePublished: post.date,
    author: { "@type": "Person", "@id": personId, name: studio.name, url: absolute("/") },
    ...(post.text ? { articleBody: post.text } : {}),
    ...(post.photos.length > 0 ? { image: post.photos.map((photo) => absolute(photo.large)) } : {}),
  })),
};
