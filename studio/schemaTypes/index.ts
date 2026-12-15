import { about } from "./about";
import { client } from "./client";
import { diaryPost } from "./diaryPost";
import { gallery } from "./gallery";

export const schemaTypes = [gallery, diaryPost, client, about];

export const singletonTypes = new Set(["gallery", "about"]);
