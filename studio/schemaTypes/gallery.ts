import { ImagesIcon } from "@sanity/icons/Images";
import { defineArrayMember, defineField, defineType } from "sanity";
import { BatchPhotoUpload } from "../components/BatchPhotoUpload";

const photo = defineArrayMember({
  name: "photo",
  title: "Photo",
  type: "image",
  fields: [
    defineField({
      name: "client",
      title: "Client",
      type: "reference",
      to: [{ type: "client" }],
      description: "Shown under the photo in the gallery. Pick one or create a new one here.",
    }),
    defineField({
      name: "onHomepage",
      title: "Show in the homepage flash",
      type: "boolean",
      initialValue: false,
    }),
    defineField({
      name: "alt",
      title: "Description",
      type: "string",
      description: "A short description for Google and for people who use screen readers.",
    }),
  ],
  preview: {
    select: { client: "client.name", kind: "client.kind", onHomepage: "onHomepage", media: "asset" },
    prepare: ({ client, kind, onHomepage, media }) => ({
      title: client ?? "No client yet",
      subtitle: [kind, onHomepage ? "Homepage" : null].filter(Boolean).join(", "),
      media,
    }),
  },
});

export const gallery = defineType({
  name: "gallery",
  title: "Gallery & homepage",
  type: "document",
  icon: ImagesIcon,
  fields: [
    defineField({
      name: "photos",
      title: "Photos",
      type: "array",
      description:
        "Drag photos to change their order. The homepage flash uses the same order and shows only the photos switched on for it.",
      of: [photo],
      options: { layout: "grid" },
      components: { input: BatchPhotoUpload },
      validation: (rule) => rule.required().min(1),
    }),
  ],
  preview: { prepare: () => ({ title: "Gallery & homepage" }) },
});
