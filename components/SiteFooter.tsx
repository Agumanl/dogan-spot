import { serif } from "@/lib/fonts";
import {
  ADDRESS_LINES,
  MAPS_URL,
  PHONE_DISPLAY,
  PHONE_TEL,
  WHATSAPP_NUMBER,
} from "@/lib/site";

export function SiteFooter() {
  return (
    <footer id="iletisim" className="scroll-mt-20 bg-[#2C1A1D] text-[#F5EBE0]">
      {/* Görünmez üst başlık: sayfada H2/H3'ten doğrudan H4'e atlanmasını önler, görünümü etkilemez */}
      <h3 className="sr-only">Mağaza ve iletişim bilgileri</h3>
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-3">
        <div>
          <p className={`${serif.className} text-2xl font-semibold`}>
            Doğan Spot
          </p>
          <p className="mt-2 max-w-xs text-sm leading-relaxed text-[#F5EBE0]/70">
            Kontrol edilmiş ikinci el mobilya, beyaz eşya ve elektronik.
            Ürünleri yerinde görebilir, nakliyeyi bizimle ayarlayabilirsiniz.
          </p>
        </div>

        <div>
          <h4 className="text-sm font-semibold">Mağaza</h4>
          <address className="mt-2 text-sm not-italic leading-relaxed text-[#F5EBE0]/70">
            {ADDRESS_LINES[0]}
            <br />
            {ADDRESS_LINES[1]}
          </address>
          <a
            href={MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex text-sm font-medium text-[#D7BBA8] underline-offset-4 hover:text-[#F5EBE0] hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#F5EBE0]"
          >
            Haritada aç
          </a>
        </div>

        <div>
          <h4 className="text-sm font-semibold">İletişim</h4>
          <ul className="mt-2 space-y-2 text-sm text-[#F5EBE0]/70">
            <li>
              <a
                href={`tel:${PHONE_TEL}`}
                className="hover:text-[#F5EBE0] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#F5EBE0]"
              >
                {PHONE_DISPLAY}
              </a>
            </li>
            <li>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#F5EBE0] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#F5EBE0]"
              >
                WhatsApp ile yazın
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-[#F5EBE0]/10 py-4 text-center text-xs text-[#F5EBE0]/50">
        © 2026 Doğan Spot. Tüm hakları saklıdır.
      </div>
    </footer>
  );
}
