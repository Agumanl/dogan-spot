import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Doğan Spot | Ankara İkinci El ve Spot Eşya Alım Satım",
    template: "%s | Doğan Spot",
  },
  description:
    "Ankara'da temiz ikinci el mobilya, beyaz eşya, televizyon ve büro eşyası alım satımı. Değerinde nakit alım, aynı gün ücretsiz nakliye ve güvenilir hizmet Doğan Spot'ta.",
  keywords: [
    "ankara ikinci el eşya",
    "ankara spotçu",
    "ikinci el eşya alanlar",
    "doğan spot",
    "çankaya ikinci el eşya",
  ],
  openGraph: {
    title: "Doğan Spot | Ankara İkinci El ve Spot Eşya Alım Satım",
    description:
      "Ankara'da temiz ikinci el mobilya, beyaz eşya, televizyon ve büro eşyası alım satımı. Değerinde nakit alım ve aynı gün ücretsiz nakliye.",
    url: "https://spotcudogan.com",
    siteName: "Doğan Spot",
    locale: "tr_TR",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="tr"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}