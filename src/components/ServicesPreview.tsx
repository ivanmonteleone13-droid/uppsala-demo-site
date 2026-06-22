import Link from "next/link";
import { business } from "@/lib/business";

export default function ServicesPreview() {
  const featured = business.services.slice(0, 3);

  return (
    <section className="py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-3xl font-bold text-[#1B4332] sm:text-4xl">
              Våra tjänster
            </h2>
            <p className="mt-4 max-w-xl text-lg text-emerald-900/70">
              Från bad och klippning till trimning och kloklipp – vi tar hand om din
              hund med omsorg.
            </p>
          </div>
          <Link
            href="/tjanster"
            className="rounded-full border border-[#2D6A4F] px-6 py-3 text-sm font-semibold text-[#2D6A4F] transition hover:bg-[#2D6A4F] hover:text-white"
          >
            Alla tjänster & priser
          </Link>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {featured.map((service) => (
            <article
              key={service.id}
              className="flex flex-col rounded-2xl border border-emerald-900/5 bg-[#F8F5F0] p-6"
            >
              <h3 className="text-xl font-semibold text-[#1B4332]">{service.name}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-emerald-900/70">
                {service.description}
              </p>
              <div className="mt-6 flex items-end justify-between border-t border-emerald-900/10 pt-4">
                <div>
                  {service.priceFrom && (
                    <p className="text-2xl font-bold text-[#2D6A4F]">
                      från {service.priceFrom} kr
                    </p>
                  )}
                  <p className="text-xs text-emerald-800/60">{service.duration}</p>
                </div>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-8 rounded-xl bg-amber-50 px-4 py-3 text-sm text-amber-900">
          <strong>Nya kunder:</strong> Ring {business.phone} innan du bokar första
          gången. Avbokning inom 48 timmar debiteras.
        </p>
      </div>
    </section>
  );
}
