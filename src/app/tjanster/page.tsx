import type { Metadata } from "next";
import { business } from "@/lib/business";

export const metadata: Metadata = {
  title: "Tjänster & priser",
  description:
    "Hundtrim, bad, trimning och kloklipp i Uppsala. Se tjänster och priser hos Fondelius Tassar.",
};

export default function ServicesPage() {
  return (
    <>
      <section className="bg-gradient-to-br from-[#1B4332] to-[#2D6A4F] py-20 text-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h1 className="text-4xl font-bold sm:text-5xl">Tjänster & priser</h1>
          <p className="mt-6 max-w-2xl text-lg text-emerald-50/90">
            Alla priser är cirka-priser och kan variera beroende på pälskvalitet,
            hundens uppförande och skick. Priserna avser tovfria hundar.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-6">
            {business.services.map((service) => (
              <article
                key={service.id}
                className="flex flex-col gap-4 rounded-2xl border border-emerald-900/10 bg-[#F8F5F0] p-6 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex-1">
                  <h2 className="text-xl font-semibold text-[#1B4332]">{service.name}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-emerald-900/70">
                    {service.description}
                  </p>
                  <p className="mt-2 text-xs text-emerald-800/60">{service.note}</p>
                </div>
                <div className="shrink-0 text-left sm:text-right">
                  {service.priceFrom ? (
                    <p className="text-2xl font-bold text-[#2D6A4F]">
                      från {service.priceFrom} kr
                    </p>
                  ) : (
                    <p className="text-lg font-semibold text-[#2D6A4F]">Drop-in</p>
                  )}
                  <p className="text-sm text-emerald-800/60">{service.duration}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-12 space-y-4 rounded-2xl border border-amber-200 bg-amber-50 p-6 text-sm text-amber-950">
            <p>
              <strong>Nya kunder:</strong> Ring {business.phone} innan du bokar första
              gången.
            </p>
            <p>
              <strong>Avbokning:</strong> Avbokning inom 48 timmar eller uteblivet besök
              debiteras den som bokat tjänsten.
            </p>
            <p>
              <strong>Tovutredning:</strong> Kostar extra om pälsen är tovig.
            </p>
            <p>
              <strong>Frisyrer:</strong> Vi klipper endast vardags- och sportfrisyrer.
            </p>
          </div>

          <div className="mt-10 text-center">
            <a
              href={business.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex rounded-full bg-[#2D6A4F] px-8 py-4 font-semibold text-white transition hover:bg-[#1B4332]"
            >
              Boka tid på Bokadirekt
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
