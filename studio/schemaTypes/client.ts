import { UsersIcon } from "@sanity/icons/Users";
import { orderRankField, orderRankOrdering } from "@sanity/orderable-document-list";
import { defineField, defineType } from "sanity";

export const client = defineType({
  name: "client",
  title: "Client",
  type: "document",
  icon: UsersIcon,
  orderings: [orderRankOrdering],
  fields: [
    defineField({ name: "name", title: "Name", type: "string", validation: (rule) => rule.required() }),
    defineField({
      name: "kind",
      title: "Type of work",
      type: "string",
      options: { list: ["Advertising", "Editorial"], layout: "radio", direction: "horizontal" },
      validation: (rule) => rule.required(),
    }),
    orderRankField({ type: "client", hidden: true }),
  ],
  preview: { select: { title: "name", subtitle: "kind" } },
});
