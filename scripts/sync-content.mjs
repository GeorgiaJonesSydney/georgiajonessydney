import { existsSync } from "node:fs";
import { mkdir, readdir, rename, rm, writeFile } from "node:fs/promises";
import { join } from "node:path";

const projectId = "kg2l48ud";
const dataset = "production";
const apiVersion = "2025-02-19";
const imageDir = join(process.cwd(), "public/images/cms");
const contentFile = join(process.cwd(), "lib/content.json");
const smallWidth = 800;
const largeWidth = 1600;
const parallelDownloads = 8;
const attempts = 3;
const homepageFallbackCount = 28;

const query = `{
  "about": *[_id == "about"][0]{ name, intro, email, instagramHandle, description, _updatedAt },
  "clients": *[_type == "client" && defined(name)] | order(orderRank) { name, kind },
  "galleryUpdated": *[_id == "gallery"][0]._updatedAt,
  "diaryUpdated": *[_type == "diaryPost"] | order(_updatedAt desc)[0]._updatedAt,
  "diary": *[_type == "diaryPost" && defined(date)] | order(date desc, _createdAt desc) {
    "id": _id,
    date,
    text,
    "photos": photos[defined(asset)]{
      "id": _key,
      alt,
      "asset": asset->{ _id, url, "width": metadata.dimensions.width, "height": metadata.dimensions.height }
    }
  },
  "photos": *[_id == "gallery"][0].photos[defined(asset)]{
    "id": _key,
    alt,
    onHomepage,
    "client": client->{ name, kind },
    "asset": asset->{ _id, url, "width": metadata.dimensions.width, "height": metadata.dimensions.height }
  }
}`;

async function fetchWithRetry(url) {
  for (let attempt = 1; ; attempt++) {
    try {
      const response = await fetch(url);
      if (response.ok) return response;
      throw new Error(`${response.status} ${await response.text()}`);
    } catch (error) {
      if (attempt === attempts) throw new Error(`Request failed: ${url}`, { cause: error });
      await new Promise((resolve) => setTimeout(resolve, attempt * 1000));
    }
  }
}

async function fetchContent() {
  const url = new URL(`https://${projectId}.api.sanity.io/v${apiVersion}/data/query/${dataset}`);
  url.searchParams.set("query", query);
  url.searchParams.set("perspective", "published");
  const { result } = await (await fetchWithRetry(url)).json();
  return result;
}

const downloads = new Map();

function toSlug(text) {
  return text
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .slice(0, 60)
    .replace(/^-+|-+$/g, "");
}

function imageAt(asset, width, label) {
  const hash = asset._id.split("-")[1].slice(0, 10);
  const file = `${toSlug(label)}-${hash}-${width}.webp`;
  downloads.set(file, `${asset.url}?w=${width}&fm=webp&q=82&fit=max`);
  return `/images/cms/${file}`;
}

function toImage({ id, alt, asset }, name) {
  const small = Math.min(asset.width, smallWidth);
  const large = Math.min(asset.width, largeWidth);
  const label = `${name} ${alt || "photograph"}`;
  return {
    id,
    width: asset.width,
    height: asset.height,
    alt: alt || `Photograph by ${name}`,
    small: imageAt(asset, small, label),
    large: imageAt(asset, large, label),
    srcSet: [...new Set([small, large])].map((width) => `${imageAt(asset, width, label)} ${width}w`).join(", "),
  };
}

function toPhoto(photo, index, name) {
  const { client, onHomepage } = photo;
  return {
    ...toImage(photo, name),
    number: index + 1,
    client: client?.name ?? "",
    credit: client?.name ? [client.name, client.kind].filter(Boolean).join(", ") : "Client",
    onHomepage: onHomepage === true,
  };
}

function toDiaryPost({ id, date, text, photos }, name) {
  return {
    id,
    date,
    text: text?.trim() ?? "",
    photos: (photos ?? []).filter(({ asset }) => asset?.url).map((photo) => toImage(photo, name)),
  };
}

async function download(file, source) {
  const target = join(imageDir, file);
  if (existsSync(target)) return;
  const response = await fetchWithRetry(source);
  await writeFile(`${target}.part`, Buffer.from(await response.arrayBuffer()));
  await rename(`${target}.part`, target);
}

async function downloadAll() {
  await mkdir(imageDir, { recursive: true });
  const queue = [...downloads];
  const workers = Array.from({ length: parallelDownloads }, async () => {
    for (let next = queue.shift(); next; next = queue.shift()) await download(...next);
  });
  await Promise.all(workers);
}

async function removeUnusedImages() {
  for (const file of await readdir(imageDir)) {
    if (!downloads.has(file)) await rm(join(imageDir, file));
  }
}

const { about, clients, diary, diaryUpdated, galleryUpdated, photos } = await fetchContent();
if (!about?.name || !about.intro || !about.email) throw new Error("About & contact is not published in Sanity");

const gallery = (photos ?? [])
  .filter(({ asset }) => asset?.url)
  .map((photo, index) => toPhoto(photo, index, about.name));
if (gallery.length === 0) throw new Error("The gallery has no published photos in Sanity");

const diaryPosts = diary
  .map((post) => toDiaryPost(post, about.name))
  .filter(({ text, photos }) => text || photos.length > 0);

const chosen = gallery.filter(({ onHomepage }) => onHomepage);
const namesOf = (kind) => clients.filter((client) => client.kind === kind).map(({ name }) => name);

const content = {
  studio: {
    name: about.name,
    intro: about.intro.trim(),
    description: (about.description || about.intro).trim(),
    email: about.email,
    instagram: about.instagramHandle ?? "",
    advertising: namesOf("Advertising"),
    editorial: namesOf("Editorial"),
  },
  updated: { about: about._updatedAt, gallery: galleryUpdated, diary: diaryUpdated ?? galleryUpdated },
  diary: diaryPosts,
  gallery,
  homepage: chosen.length > 0 ? chosen : gallery.slice(0, homepageFallbackCount),
};

await downloadAll();
await writeFile(contentFile, `${JSON.stringify(content, null, 2)}\n`);
await removeUnusedImages();
console.log(
  `Synced ${gallery.length} photos (${content.homepage.length} on the homepage), ${diaryPosts.length} diary posts and ${clients.length} clients`,
);
