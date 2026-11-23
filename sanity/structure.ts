import type { StructureResolver } from "sanity/structure";

// https://www.sanity.io/docs/structure-builder-cheat-sheet
export const structure: StructureResolver = (S) =>
  S.list()
    .title("Ecommerce Admin")
    .items([
      S.documentTypeListItem("category").title("Categories"),
      S.listItem()
        .title("Deal Countdown")
        .child(
          S.document()
            .schemaType("dealSettings")
            .documentId("dealSettings")
            .title("Deal Countdown")
        ),
      S.divider(),
      ...S.documentTypeListItems().filter(
        (item) =>
          item.getId() &&
          !["category", "dealSettings"].includes(item.getId()!)
      ),
    ]);
