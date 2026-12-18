/**
- Sanity Studio, projenin içinde /studio adresinde çalışır.
- [[...tool]] (catch-all) rotası, Studio'nun kendi iç sayfalarının
- (örn. /studio/structure/product) çalışması için gereklidir.
 */
import type { Metadata } from "next";
import { NextStudio } from "next-sanity/studio";
import config from "@/sanity.config";

export const metadata: Metadata = {
  title: "Yönetim Paneli | Doğan Spot",
  robots: { index: false, follow: false },
};

export default function StudioPage() {
  return <NextStudio config={config} />;
}