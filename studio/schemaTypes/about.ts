import { UserIcon } from "@sanity/icons/User";
import { defineField, defineType } from "sanity";

export const about = defineType({
  name: "about",
  title: "About & contact",
  type: "document",
  icon: UserIcon,
  fields: [
    defineField({
      name: "name",
      title: "Name",
      type: "string",
      description: "Shown at the top of every page and on the opening screen.",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "intro",
      title: "Opening line",
      type: "text",
      rows: 3,
      description: "The first sentence on the About page.",
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "email", title: "Email", type: "string", validation: (rule) => rule.required().email() }),
    defineField({
      name: "instagramHandle",
      title: "Instagram name",
      type: "string",
      description: "Without the @.",
      validation: (rule) => rule.required().regex(/^[A-Za-z0-9._]+$/, { name: "Instagram name without the @" }),
    }),
    defineField({
      name: "description",
      title: "Search description",
      type: "text",
      rows: 3,
      description: "The sentence shown under the website in Google results.",
      validation: (rule) => rule.max(200).warning("Google usually cuts this off after about 160 characters."),
    }),
  ],
  preview: { prepare: () => ({ title: "About & contact" }) },
});
