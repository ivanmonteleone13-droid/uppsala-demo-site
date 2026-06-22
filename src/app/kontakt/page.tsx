import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import { business, getFullAddress, getMapsEmbedUrl, getMapsLink } from "@/lib/business";

export const metadata: Metadata = {
  title: "Kontakt",
  description: `Kontakta ${business.name} i Uppsala. Boka tid, ring eller besök oss på Salabacksgatan.`,
};

export default function ContactPage() {
  return (
    <>
      <section className="bg-gradient-to-br from-[#1B4332] to-[#2D6A4F] py-20 text-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h1 className="text-4xl font-bold sm:text-5xl">Kontakt</h1>
          <p className="mt-6 max-w-2xl text-lg text-emerald-50/90">
            Vi finns på Salabacksgatan i Uppsala. Hör av dig eller boka direkt online.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-bold text-[#1B4332]">Kontaktuppgifter</h2>
            <dl className="mt-8 space-y-6">
              <div>
                <dt className="text-sm font-medium text-emerald-800/60">Adress</dt>
                <dd className="mt-1 text-lg text-[#1B4332]">{getFullAddress()}</dd>
              </div>
              <div>
                <dt className="text-sm font-medium text-emerald-800/60">Telefon</dt>
                <dd>
                  <a
                    href={business.phoneLink}
                    className="text-lg font-semibold text-[#2D6A4F] hover:underline"
                  >
                    {business.phone}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-sm font-medium text-emerald-800/60">Bokning</dt>
                <dd>
                  <a
                    href={business.bookingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#2D6A4F] hover:underline"
                  >
                    Boka via Bokadirekt →
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-sm font-medium text-emerald-800/60">Sociala medier</dt>
                <dd className="flex gap-4">
                  <a
                    href={business.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#2D6A4F] hover:underline"
                  >
                    Facebook
                  </a>
                  <a
                    href={business.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#2D6A4F] hover:underline"
                  >
                    Instagram
                  </a>
                </dd>
              </div>
            </dl>

            <div className="mt-10">
              <h3 className="text-lg font-semibold text-[#1B4332]">Öppettider</h3>
              <p className="mt-2 text-sm text-amber-800">{business.hours.note}</p>
              <table className="mt-4 w-full text-sm">
                <tbody>
                  {business.hours.regular.map((row) => (
                    <tr key={row.day} className="border-b border-emerald-900/5">
                      <td className="py-2 font-medium text-[#1B4332]">{row.day}</td>
                      <td className="py-2 text-right text-emerald-900/70">{row.hours}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <ContactForm />
        </div>
      </section>

      <section className="bg-[#F8F5F0] py-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="mb-6 text-2xl font-bold text-[#1B4332]">Hitta hit</h2>
          <div className="overflow-hidden rounded-2xl shadow-lg">
            <iframe
              title={`Karta till ${business.name}`}
              src={getMapsEmbedUrl()}
              width="100%"
              height="400"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
          <p className="mt-4 text-center">
            <a
              href={getMapsLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-[#2D6A4F] hover:underline"
            >
              Öppna i Google Maps →
            </a>
          </p>
        </div>
      </section>
    </>
  );
}
