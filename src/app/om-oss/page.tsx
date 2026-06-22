import type { Metadata } from "next";
import Link from "next/link";
import { business } from "@/lib/business";

export const metadata: Metadata = {
  title: "Om oss",
  description: `Lär känna ${business.name} – erfaren hundsalong i Uppsala med personlig omsorg sedan ${business.foundedYear}.`,
};

export default function AboutPage() {
  return (
    <>
      <section className="bg-gradient-to-br from-[#1B4332] to-[#2D6A4F] py-20 text-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h1 className="text-4xl font-bold sm:text-5xl">Om {business.name}</h1>
          <p className="mt-6 max-w-2xl text-lg text-emerald-50/90">
            En lugn hundsalong där varje hund behandlas som den unika individ den är.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl font-bold text-[#1B4332]">Vår historia</h2>
            <p className="mt-6 leading-relaxed text-emerald-900/80">
              Hos {business.name} på Salabacksgatan i Uppsala erbjuder vi professionell
              hundtrimning, bad och kloklippning i en trygg och lugn miljö. {business.owner}{" "}
              har trimmat och badat hundar sedan {business.foundedYear} och arbetar med
              positiva metoder – alltid anpassat efter varje hunds behov.
            </p>
            <p className="mt-4 leading-relaxed text-emerald-900/80">
              Vi arbetar med en hund i taget för att minimera stress och skapa en
              positiv upplevelse. Vi klipper vardags- och sportfrisyrer samt erbjuder
              trimning för raser som tax, terrier och Jack Russell.
            </p>
          </div>

          <div className="rounded-3xl bg-[#F8F5F0] p-8">
            <h2 className="text-2xl font-bold text-[#1B4332]">I siffror</h2>
            <dl className="mt-6 space-y-6">
              <div>
                <dt className="text-sm font-medium text-emerald-800/60">Betyg</dt>
                <dd className="text-3xl font-bold text-[#2D6A4F]">
                  {business.rating} / 5
                </dd>
              </div>
              <div>
                <dt className="text-sm font-medium text-emerald-800/60">Omdömen</dt>
                <dd className="text-3xl font-bold text-[#2D6A4F]">
                  {business.reviewCount}+
                </dd>
              </div>
              <div>
                <dt className="text-sm font-medium text-emerald-800/60">Erfarenhet</dt>
                <dd className="text-3xl font-bold text-[#2D6A4F]">
                  Sedan {business.foundedYear}
                </dd>
              </div>
              <div>
                <dt className="text-sm font-medium text-emerald-800/60">Ägare</dt>
                <dd className="text-xl font-semibold text-[#1B4332]">{business.owner}</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <section className="bg-[#F8F5F0] py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="text-3xl font-bold text-[#1B4332]">Vårt arbetssätt</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              {
                title: "Förberedelse",
                text: "Se till att din hund är välrastad och genomborstad inför besöket för bästa resultat.",
              },
              {
                title: "Individuell vård",
                text: "Vi anpassar behandlingen efter päls, temperament och behov – inga stressiga väntrum.",
              },
              {
                title: "Eftervård",
                text: "Vi ger råd om pälsvård hemma så din hund håller sig fin längre mellan besöken.",
              },
            ].map((item) => (
              <article key={item.title} className="rounded-2xl bg-white p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-[#1B4332]">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-emerald-900/70">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-6xl px-4 text-center sm:px-6">
          <h2 className="text-3xl font-bold text-[#1B4332]">Vill du veta mer?</h2>
          <p className="mt-4 text-emerald-900/70">
            Kontakta oss eller boka en tid – vi hjälper dig gärna.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
            <Link
              href="/kontakt"
              className="rounded-full bg-[#2D6A4F] px-8 py-4 font-semibold text-white transition hover:bg-[#1B4332]"
            >
              Kontakta oss
            </Link>
            <a
              href={business.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-[#2D6A4F] px-8 py-4 font-semibold text-[#2D6A4F] transition hover:bg-emerald-50"
            >
              Boka tid
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
