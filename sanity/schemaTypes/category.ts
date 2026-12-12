import { defineField, defineType } from "sanity";
import { HtmlImportInput } from "../components/HtmlImportInput";
import { articleBlock } from "./articleBlock";
import { turkishSlugify } from "./slugify";

export const categoryType = defineType({
  name: "category",
  title: "Kategori",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Başlık",
      type: "string",
      description: "Örn: Beyaz Eşya, Adresten Nakit Eşya Alımı",
      validation: (rule) => rule.required().min(2).max(80),
    }),
    defineField({
      name: "slug",
      title: "Slug (URL)",
      type: "slug",
      description: "Sitedeki adres: /kategoriler/slug. 'Generate' düğmesine basın.",
      options: { source: "title", maxLength: 96, slugify: turkishSlugify },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "categoryType",
      title: "Kategori Türü",
      type: "string",
      options: {
        list: [
          { title: "Ürünler (satılık ürün kategorisi)", value: "product" },
          { title: "Hizmetler (alım & ekspertiz)", value: "service" },
        ],
        layout: "radio",
      },
      initialValue: "product",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "parent",
      title: "Üst Kategori",
      type: "reference",
      to: [{ type: "category" }],
      description:
        "Boş bırakırsanız bu kayıt bir ANA KATEGORİ olur. Bir kategori seçerseniz bu kayıt, seçtiğiniz kategorinin ALT KATEGORİSİ olur. Listede yalnızca ana kategoriler görünür (alt kategorinin altına alt kategori açılamaz).",
      options: {
        // Sadece ana kategoriler (üst kategorisi olmayanlar) ve kaydın kendisi hariç
        filter: ({ document }) => {
          const id = String(document._id ?? "").replace(/^drafts\./, "");
          return {
            filter: "!defined(parent) && _id != $id && _id != $draftId",
            params: { id, draftId: `drafts.${id}` },
          };
        },
      },
      validation: (rule) =>
        rule.custom(async (value, context) => {
          if (!value?._ref) return true; // boş = ana kategori

          const id = String(context.document?._id ?? "").replace(
            /^drafts\./,
            "",
          );
          if (id && value._ref === id) {
            return "Bir kategori kendi üst kategorisi olamaz.";
          }

          const client = context.getClient({ apiVersion: "2025-02-19" });
          const check = await client.fetch<{
            childCount: number;
            parentIsChild: boolean;
          }>(
            `{
              "childCount": count(*[_type == "category" && parent._ref == $id]),
              "parentIsChild": defined(*[_id == $ref][0].parent)
            }`,
            { id, ref: value._ref },
          );

          if (check.parentIsChild) {
            return "Seçtiğiniz kategori zaten bir alt kategori. Üst kategori olarak yalnızca ana kategoriler seçilebilir.";
          }
          if (check.childCount > 0) {
            return "Bu kategorinin kendi alt kategorileri var. Önce onları başka bir ana kategoriye taşıyın, sonra bunu alt kategori yapın.";
          }
          return true;
        }),
    }),
    defineField({
      name: "description",
      title: "Kısa Açıklama",
      type: "text",
      rows: 5,
      description:
        "Düz metin. Kategori kartlarında, sayfanın üst bölümünde ve Google sonuçlarında görünür. Başlık (H2) eklenemez, başlıklı uzun metin için aşağıdaki 'Detaylı İçerik' alanını kullanın.",
      validation: (rule) => rule.required().min(20).max(1200),
    }),
    defineField({
      name: "content",
      title: "Detaylı İçerik (Makale)",
      type: "array",
      description:
        "İsteğe bağlı. Kategori sayfasında ürünlerin altında (hizmetlerde üstte) görünen SEO metni. Başlıklar için H2/H3 kullanın. Hazır HTML kodunuz varsa sağ üstteki 'HTML kodundan içe aktar' düğmesini kullanın.",
      // Düzenleyicinin üstüne HTML'den içe aktarma düğmesi ekler
      components: { input: HtmlImportInput },
      of: [articleBlock],
    }),
    defineField({
      name: "image",
      title: "Görsel",
      type: "image",
      options: { hotspot: true },
      description: "İsteğe bağlı. Ana sayfadaki kategori kutusunda görünür.",
      fields: [
        defineField({
          name: "alt",
          title: "Alternatif metin",
          type: "string",
        }),
      ],
    }),
    defineField({
      name: "order",
      title: "Sıra",
      type: "number",
      description: "İsteğe bağlı. Küçük sayı önce görünür (1, 2, 3...).",
      validation: (rule) => rule.min(0).integer(),
    }),
  ],

  orderings: [
    {
      title: "Sıraya göre",
      name: "orderAsc",
      by: [
        { field: "order", direction: "asc" },
        { field: "title", direction: "asc" },
      ],
    },
  ],

  preview: {
    select: {
      title: "title",
      type: "categoryType",
      media: "image",
      parentTitle: "parent.title",
    },
    prepare({ title, type, media, parentTitle }) {
      // Ana kategori: "Ana Kategori" · Alt kategori: "Alt Kategori • Üst: <ana kategori>"
      const level = parentTitle
        ? `Alt Kategori • Üst: ${parentTitle}`
        : "Ana Kategori";
      return {
        title,
        subtitle: type === "service" ? `${level} • Hizmet` : level,
        media,
      };
    },
  },
});
