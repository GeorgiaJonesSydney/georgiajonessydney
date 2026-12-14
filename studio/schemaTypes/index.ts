import { about } from "./about";
import { client } from "./client";
import { gallery } from "./gallery";

export const schemaTypes = [gallery, client, about];

export const singletonTypes = new Set(["gallery", "about"]);
