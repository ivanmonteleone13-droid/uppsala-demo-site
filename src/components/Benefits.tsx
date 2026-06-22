import { business } from "@/lib/business";

export default function Benefits() {
  return (
    <section className="bg-[#F8F5F0] py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold text-[#1B4332] sm:text-4xl">
            Varför välja {business.name}?
          </h2>
          <p className="mt-4 text-lg text-emerald-900/70">
            En hundsalong där din fyrbente vän står i centrum.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {business.usps.map((usp, index) => (
            <article
              key={usp.title}
              className="rounded-2xl border border-emerald-900/5 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <div
                className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#2D6A4F]/10 text-2xl text-[#2D6A4F]"
                aria-hidden
              >
                {["🐾", "💚", "⭐", "✂️"][index]}
              </div>
              <h3 className="text-lg font-semibold text-[#1B4332]">{usp.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-emerald-900/70">
                {usp.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
