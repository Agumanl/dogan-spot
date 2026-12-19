"use client";

import { useState, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";

interface CategoryMoreProps {
  /** Gizlenen (henüz ürünü olmayan) kategori sayısı. */
  count: number;
  /** Sunucuda hazırlanmış kategori kutuları (<li> öğeleri). */
  children: ReactNode;
}

/**
 * "Daha fazla kategori" düğmesi: henüz ürünü olmayan kategorileri açıp kapatır.
 * Kategori kutuları sayfada her zaman bulunur (arama motorları görür), yalnızca ekranda gizlenir.
 */
export function CategoryMore({ count, children }: CategoryMoreProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="mt-4 sm:mt-5">
      <ul
        id="daha-fazla-kategori"
        className={
          open
            ? "grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5"
            : "hidden"
        }
      >
        {children}
      </ul>

      <div className="mt-6 flex justify-center">
        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="daha-fazla-kategori"
          className="inline-flex items-center gap-2 rounded-xl border border-[#2C1A1D]/20 bg-white px-6 py-3 text-sm font-semibold text-[#2C1A1D] transition-colors hover:border-[#8D6E63] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2C1A1D]"
        >
          {open ? "Daha az göster" : `Daha fazla kategori (${count})`}
          <ChevronDown
            className={`h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`}
            aria-hidden="true"
          />
        </button>
      </div>
    </div>
  );
}
