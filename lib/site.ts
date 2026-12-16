/** Ülke kodu ile başlayan, boşluksuz numara (WhatsApp bağlantıları bunu kullanır). */
export const WHATSAPP_NUMBER = "905344030605";

/** Sitede görünen telefon numarası ve arama bağlantısı (tel:) için biçim. */
export const PHONE_DISPLAY = "0534 403 06 05";
export const PHONE_TEL = "+905344030605";

/** Mağaza adresi */
export const ADDRESS_LINES = [
  "Tınaztepe, Libya Cd. No: 15/C",
  "06660 Çankaya / Ankara",
] as const;
export const ADDRESS_FULL = "Tınaztepe, Libya Cd. No: 15/C, 06660 Çankaya/Ankara";

/** Google Haritalar'da adresi açan bağlantı. */
export const MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  ADDRESS_FULL,
)}`;

export const SITE_NAME = "Doğan Spot";

/**
 * Sitenin canlı adresi (sonunda / olmadan). WhatsApp mesajındaki ürün linki,
 * canonical ve sosyal medya önizlemeleri için kullanılır.
 * Varsayılan canlı adrestir. Farklı bir adres için NEXT_PUBLIC_SITE_URL tanımlayın.
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://spotcudogan.com"
).replace(/\/$/, "");
