import { AddIcon } from "@sanity/icons/Add";
import { ComposeIcon } from "@sanity/icons/Compose";
import { ImagesIcon } from "@sanity/icons/Images";
import { UserIcon } from "@sanity/icons/User";
import { UsersIcon } from "@sanity/icons/Users";
import { orderableDocumentListDeskItem } from "@sanity/orderable-document-list";
import type { StructureResolver } from "sanity/structure";

export const structure: StructureResolver = (S, context) => {
  const singleton = (type: string, title: string, icon: typeof UserIcon) =>
    S.listItem()
      .title(title)
      .id(type)
      .icon(icon)
      .child(S.document().schemaType(type).documentId(type).title(title));

  const clientList = (kind: "Advertising" | "Editorial") => {
    const template = `client-${kind.toLowerCase()}`;
    return orderableDocumentListDeskItem({
      type: "client",
      id: template,
      title: `${kind} clients`,
      icon: UsersIcon,
      filter: "kind == $kind",
      params: { kind },
      createIntent: false,
      menuItems: [
        S.menuItem()
          .title(`New ${kind.toLowerCase()} client`)
          .icon(AddIcon)
          .showAsAction(true)
          .intent({ type: "create", params: { type: "client", template } })
          .serialize(),
      ],
      S,
      context,
    });
  };

  return S.list()
    .title("Website")
    .items([
      singleton("gallery", "Gallery & homepage", ImagesIcon),
      S.listItem()
        .title("Diary")
        .id("diary")
        .icon(ComposeIcon)
        .child(
          S.documentTypeList("diaryPost")
            .title("Diary")
            .defaultOrdering([
              { field: "date", direction: "desc" },
              { field: "_createdAt", direction: "desc" },
            ]),
        ),
      S.divider(),
      clientList("Advertising"),
      clientList("Editorial"),
      S.divider(),
      singleton("about", "About & contact", UserIcon),
    ]);
};
