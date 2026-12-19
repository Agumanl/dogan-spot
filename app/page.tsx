import { About } from "@/components/About";
import { Catalog } from "@/components/Catalog";
import { CategoryGrid } from "@/components/CategoryGrid";
import { Header } from "@/components/Header";
import { HomeServices } from "@/components/HomeServices";
import { HeroBanner } from "@/components/HeroBanner";
import { SellSteps } from "@/components/SellSteps";
import { SiteFooter } from "@/components/SiteFooter";
import { sans } from "@/lib/fonts";
import { getCategories, getProducts, getServices } from "@/sanity/lib/queries";
import type { CategorySummary, Product } from "@/types/product";
import type { ServiceSummary } from "@/types/service";

// Bu dosya bir sunucu bileşenidir ("use client" yok):
// ürünler ve kategoriler sunucuda Sanity'den çekilir, böylece HTML içinde hazır gelir (SEO için iyi).
export default async function HomePage() {
  let products: Product[] = [];
  let categories: CategorySummary[] = [];
  let services: ServiceSummary[] = [];
  let loadFailed = false;

  try {
    [products, categories, services] = await Promise.all([
      getProducts(),
      getCategories(),
      // Hizmetler alınamazsa ürün listesi etkilenmesin diye hata burada yutulur
      getServices().catch(() => [] as ServiceSummary[]),
    ]);
  } catch (error) {
    console.error("Sanity verisi alınamadı:", error);
    loadFailed = true;
  }

  const productCategories = categories.filter(
    (c) => c.categoryType === "product",
  );

  // Hizmet belgeleri (Studio > Hizmet) varsa "Hizmetlerimiz" bölümü onlardan gelir;
  // yoksa eski, kategori tabanlı hizmet kutuları yedek olarak gösterilmeye devam eder.
  const gridCategories = services.length > 0 ? productCategories : categories;

  // Kategori kutularında gösterilecek ürün sayıları (kategori adresine göre)
  const counts: Record<string, number> = {};
  for (const category of productCategories) {
    counts[category.slug] = products.filter(
      (p) => p.category?.slug === category.slug,
    ).length;
  }

  // Ürün listesindeki filtre çiplerinde de yalnızca içinde ürün olan kategoriler görünür
  const catalogCategories = productCategories.filter(
    (c) => (counts[c.slug] ?? 0) > 0,
  );

  return (
    // overflow-x-clip: içerik taşsa bile sayfa yatay yalpalamaz (sticky header bozulmaz)
    <div
      className={`${sans.className} min-h-screen overflow-x-clip bg-[#FDFBF7] text-[#2C1A1D] antialiased`}
    >
      <Header categories={categories} />

      <main>
        <HeroBanner />

        {/* Hizmetlerimiz: ürün kategorilerinin üstünde; Sanity'deki hizmet belgelerinden gelir, /hizmetler/[slug] sayfalarına bağlanır */}
        <HomeServices services={services} />

        {/* Satılık ürün kategorileri: önce ürünü olanlar, diğerleri "Daha fazla kategori" ile açılır */}
        <CategoryGrid categories={gridCategories} counts={counts} />

        {/* Ürün listesi, arama ve filtreleme */}
        <Catalog
          products={products}
          categories={catalogCategories}
          loadFailed={loadFailed}
        />

        <SellSteps />

        <About />
      </main>

      <SiteFooter />
    </div>
  );
}
