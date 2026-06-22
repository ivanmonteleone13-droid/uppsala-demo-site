import { business } from "@/lib/business";

export default function Testimonials() {
  return (
    <section className="bg-[#1B4332] py-20 text-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold sm:text-4xl">Vad våra kunder säger</h2>
          <p className="mt-4 text-emerald-100/80">
            Utdrag från offentliga kundrecensioner på Bokadirekt (parafraserade).
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {business.testimonials.map((review, index) => (
            <figure
              key={index}
              className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur"
            >
              <div className="mb-4 flex gap-1 text-[#D4A574]" aria-label={`${review.rating} av 5 stjärnor`}>
                {Array.from({ length: review.rating }).map((_, i) => (
                  <span key={i} aria-hidden>
                    ★
                  </span>
                ))}
              </div>
              <blockquote className="text-sm leading-relaxed text-emerald-50/90">
                &ldquo;{review.text}&rdquo;
              </blockquote>
              <figcaption className="mt-4 text-xs text-emerald-100/60">
                — {review.author} · {review.source}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
