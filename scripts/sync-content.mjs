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
  "about": *[_id == "about"][0]{ name, intro, email, instagramHandle, description },
  "clients": *[_type == "client" && defined(name)] | order(orderRank) { name, kind },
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

function imageAt(asset, width) {
  const hash = asset._id.split("-")[1];
  const file = `${hash}-${width}.webp`;
  downloads.set(file, `${asset.url}?w=${width}&fm=webp&q=82&fit=max`);
  return `/images/cms/${file}`;
}

function toPhoto({ id, alt, onHomepage, client, asset }, index, name) {
  const small = Math.min(asset.width, smallWidth);
  const large = Math.min(asset.width, largeWidth);
  return {
    id,
    number: index + 1,
    width: asset.width,
    height: asset.height,
    alt: alt || `Photograph by ${name}`,
    credit: client?.name ? [client.name, client.kind].filter(Boolean).join(", ") : "Client",
    onHomepage: onHomepage === true,
    small: imageAt(asset, small),
    large: imageAt(asset, large),
    srcSet: [...new Set([small, large])].map((width) => `${imageAt(asset, width)} ${width}w`).join(", "),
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

const { about, clients, photos } = await fetchContent();
if (!about?.name || !about.intro || !about.email) throw new Error("About & contact is not published in Sanity");

const gallery = (photos ?? [])
  .filter(({ asset }) => asset?.url)
  .map((photo, index) => toPhoto(photo, index, about.name));
if (gallery.length === 0) throw new Error("The gallery has no published photos in Sanity");

const chosen = gallery.filter(({ onHomepage }) => onHomepage);
const namesOf = (kind) => clients.filter((client) => client.kind === kind).map(({ name }) => name);

const content = {
  studio: {
    name: about.name,
    intro: about.intro,
    description: about.description || about.intro,
    email: about.email,
    instagram: about.instagramHandle ?? "",
    advertising: namesOf("Advertising"),
    editorial: namesOf("Editorial"),
  },
  gallery,
  homepage: chosen.length > 0 ? chosen : gallery.slice(0, homepageFallbackCount),
};

await downloadAll();
await writeFile(contentFile, `${JSON.stringify(content, null, 2)}\n`);
await removeUnusedImages();
console.log(`Synced ${gallery.length} photos (${content.homepage.length} on the homepage) and ${clients.length} clients`);
