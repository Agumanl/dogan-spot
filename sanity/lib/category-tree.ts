import { cacheLife, cacheTag } from "next/cache";
import { client } from "@/sanity/lib/client";
import type { CategorySummary } from "@/types/product";

/** Ana kategori + altındaki alt kategoriler. */
export interface CategoryTreeNode extends CategorySummary {
  subcategories: CategorySummary[];
}

/**
 * Ana kategorileri (üst kategorisi olmayanlar) ve her birinin alt kategorilerini
 * iç içe (`subcategories`) tek sorguda getirir.
 * `^._id`, alt sorgudan bakıldığında bir üstteki (ana kategori) belgenin kimliğidir.
 */
export const CATEGORY_TREE_QUERY = `*[_type == "category" && !defined(parent) && defined(slug.current)]
  | order(coalesce(order, 999) asc, title asc) {
    "id": _id,
    title,
    "slug": slug.current,
    categoryType,
    description,
    image{ _key, alt, asset, hotspot, crop },
    "subcategories": *[_type == "category" && parent._ref == ^._id && defined(slug.current)]
      | order(coalesce(order, 999) asc, title asc) {
        "id": _id,
        title,
        "slug": slug.current,
        categoryType,
        description,
        image{ _key, alt, asset, hotspot, crop }
      }
  }`;

export async function getCategoryTree(): Promise<CategoryTreeNode[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("categories");

  return client.fetch<CategoryTreeNode[]>(CATEGORY_TREE_QUERY);
}
