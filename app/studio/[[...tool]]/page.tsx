/**
- Sanity Studio, projenin içinde /studio adresinde çalışır.
- [[...tool]] (catch-all) rotası, Studio'nun kendi iç sayfalarının
- (örn. /studio/structure/product) çalışması için gereklidir.
 */
import type { Metadata } from "next";
import { Suspense } from "react";
import { connection } from "next/server";
import { NextStudio } from "next-sanity/studio";
import config from "@/sanity.config";

export const metadata: Metadata = {
  title: "Yönetim Paneli | Doğan Spot",
  robots: { index: false, follow: false },
};

async function StudioWrapper() {
  await connection();
  return <NextStudio config={config} />;
}

export default function StudioPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center">Yönetim Paneli Yükleniyor...</div>}>
      <StudioWrapper />
    </Suspense>
  );
}