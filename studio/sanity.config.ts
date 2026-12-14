import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { media } from "sanity-plugin-media";
import { schemaTypes, singletonTypes } from "./schemaTypes";
import { structure } from "./structure";

export default defineConfig({
  name: "default",
  title: "Georgia Jones",
  projectId: "kg2l48ud",
  dataset: "production",
  plugins: [structureTool({ structure }), media()],
  schema: {
    types: schemaTypes,
    templates: (templates) => [
      ...templates.filter(({ schemaType }) => !singletonTypes.has(schemaType)),
      { id: "client-advertising", title: "Advertising client", schemaType: "client", value: { kind: "Advertising" } },
      { id: "client-editorial", title: "Editorial client", schemaType: "client", value: { kind: "Editorial" } },
    ],
  },
  document: {
    actions: (actions, { schemaType }) =>
      singletonTypes.has(schemaType)
        ? actions.filter(({ action }) => action && ["publish", "discardChanges", "restore"].includes(action))
        : actions,
  },
});
