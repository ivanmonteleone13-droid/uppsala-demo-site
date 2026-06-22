import Link from "next/link";
import { business, getFullAddress } from "@/lib/business";

export default function CtaBanner() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="overflow-hidden rounded-3xl bg-gradient-to-r from-[#D4A574] to-[#e8c9a0] p-8 sm:p-12">
          <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
            <div>
              <h2 className="text-3xl font-bold text-[#1B4332] sm:text-4xl">
                Redo att boka?
              </h2>
              <p className="mt-4 text-lg text-[#1B4332]/80">
                Besök oss på {getFullAddress()} eller boka din tid online via
                Bokadirekt.
              </p>
            </div>
            <div className="flex flex-col gap-4 sm:flex-row lg:justify-end">
              <a
                href={business.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full bg-[#1B4332] px-8 py-4 font-semibold text-white transition hover:bg-[#0d2818]"
              >
                Boka via Bokadirekt
              </a>
              <Link
                href="/kontakt"
                className="inline-flex items-center justify-center rounded-full border-2 border-[#1B4332] bg-transparent px-8 py-4 font-semibold text-[#1B4332] transition hover:bg-[#1B4332]/10"
              >
                Kontakta oss
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
