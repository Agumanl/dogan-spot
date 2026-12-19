import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { serif } from "@/lib/fonts";
import { getServiceIcon } from "@/lib/service-icons";
import type { ServiceSummary } from "@/types/service";

/** Ana sayfada gösterilecek en fazla hizmet sayısı (Studio'daki sıraya göre ilk N). */
const FEATURED_LIMIT = 6;

interface HomeServicesProps {
  services: ServiceSummary[];
}

export function HomeServices({ services }: HomeServicesProps) {
  if (services.length === 0) return null;

  const featured = services.slice(0, FEATURED_LIMIT);

  return (
    <section
      id="hizmetler"
      aria-labelledby="hizmetlerimiz-baslik"
      className="mx-auto mt-14 max-w-6xl scroll-mt-24 px-4 md:mt-20"
    >
      <div className="rounded-3xl bg-[#2C1A1D] px-5 py-10 text-[#F5EBE0] sm:px-8 md:px-10 md:py-14">
        <div className="max-w-2xl">
          <h2
            id="hizmetlerimiz-baslik"
            className={`${serif.className} text-3xl font-semibold tracking-tight sm:text-4xl`}
          >
            Hizmetlerimiz
          </h2>
          <p className="mt-2 text-[#F5EBE0]/75">
            Sunduğumuz hizmetlerin ayrıntılarını inceleyin, size uygun olanı
            seçin.
          </p>
        </div>

        <ul className="mt-8 grid gap-3 sm:gap-4 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((service) => {
            const Icon = getServiceIcon(service.slug);
            return (
              <li key={service.id}>
                <Link
                  href={`/hizmetler/${service.slug}`}
                  className="group flex h-full items-start gap-4 rounded-2xl border border-[#F5EBE0]/15 bg-[#F5EBE0]/5 p-4 transition-colors hover:border-[#F5EBE0]/40 hover:bg-[#F5EBE0]/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5EBE0] sm:p-5"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#8D6E63] bg-[#3A2428]">
                    <Icon
                      className="h-6 w-6 text-[#D7BBA8]"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  </span>
                  <span className="min-w-0 flex-1">
                    <h3
                      className={`${serif.className} text-lg font-semibold leading-snug`}
                    >
                      {service.title}
                    </h3>
                    <span className="mt-1.5 line-clamp-2 block text-sm leading-relaxed text-[#F5EBE0]/70">
                      {service.summary}
                    </span>
                    <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-[#D7BBA8]">
                      Detayları oku
                      <ArrowRight
                        className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="mt-8 flex justify-center md:justify-start">
          <Link
            href="/hizmetler"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#F5EBE0] px-6 py-3.5 text-center text-base font-semibold text-[#2C1A1D] transition-colors hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F5EBE0]"
          >
            Tüm Hizmetlerimizi ve İlçeleri Gör
            <ArrowRight className="h-5 w-5 shrink-0" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
