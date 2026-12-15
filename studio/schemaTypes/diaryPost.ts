import { ComposeIcon } from "@sanity/icons/Compose";
import { defineArrayMember, defineField, defineType } from "sanity";
import { BatchPhotoUpload } from "../components/BatchPhotoUpload";

const today = () => new Date().toLocaleDateString("en-CA");

export const diaryPost = defineType({
  name: "diaryPost",
  title: "Diary post",
  type: "document",
  icon: ComposeIcon,
  validation: (rule) =>
    rule.custom((post) => {
      const photos = post?.photos as unknown[] | undefined;
      return photos?.length || post?.text ? true : "Add a photo or some text";
    }),
  fields: [
    defineField({
      name: "photos",
      title: "Photos",
      type: "array",
      description: "Optional. Drag photos to change their order within the post.",
      of: [
        defineArrayMember({
          name: "photo",
          title: "Photo",
          type: "image",
          fields: [
            defineField({
              name: "alt",
              title: "Description",
              type: "string",
              description: "A short description for Google and for people who use screen readers.",
            }),
          ],
        }),
      ],
      options: { layout: "grid" },
      components: { input: BatchPhotoUpload },
    }),
    defineField({ name: "text", title: "Text", type: "text", rows: 6, description: "Optional." }),
    defineField({
      name: "date",
      title: "Date",
      type: "date",
      description: "The newest post shows first.",
      options: { dateFormat: "D MMMM YYYY" },
      initialValue: today,
      validation: (rule) => rule.required(),
    }),
  ],
  orderings: [{ title: "Newest first", name: "newest", by: [{ field: "date", direction: "desc" }] }],
  preview: {
    select: { text: "text", date: "date", media: "photos.0.asset" },
    prepare: ({ text, date, media }) => ({ title: text || "Photos", subtitle: date, media }),
  },
});
