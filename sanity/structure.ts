import type { StructureResolver } from "sanity/structure";

const CATEGORY_ORDERING = [
  { field: "order", direction: "asc" as const },
  { field: "title", direction: "asc" as const },
];

/**
 * Studio sol menüsü: kategoriler tek karışık liste yerine
 * "Ana Kategoriler" ve "Alt Kategoriler" olarak iki ayrı sekmede gösterilir.
 */
export const structure: StructureResolver = (S) =>
  S.list()
    .title("İçerik")
    .items([
      S.listItem()
        .id("main-categories")
        .title("Ana Kategoriler")
        .child(
          S.documentList()
            .id("main-categories-list")
            .title("Ana Kategoriler")
            .schemaType("category")
            .filter('_type == "category" && !defined(parent)')
            .defaultOrdering(CATEGORY_ORDERING),
        ),
      S.listItem()
        .id("sub-categories")
        .title("Alt Kategoriler")
        .child(
          S.documentList()
            .id("sub-categories-list")
            .title("Alt Kategoriler")
            .schemaType("category")
            .filter('_type == "category" && defined(parent)')
            .defaultOrdering(CATEGORY_ORDERING),
        ),
      S.divider(),
      // Diğer belge türleri (Ürün, Hizmet...) olduğu gibi listelenir; kategori yukarıda ayrıldığı için çıkarılır
      ...S.documentTypeListItems().filter(
        (item) => item.getId() !== "category",
      ),
    ]);
