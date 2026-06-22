import { business } from "@/lib/business";

const pairs = [
  { before: "Tovig & ojämn päls", after: "Silkeslen & välvårdad", emoji: "🐕" },
  { before: "Stressad vid trim", after: "Lugn SPA-upplevelse", emoji: "🛁" },
  { before: "Oklippta klor", after: "Skonsamt klippta", emoji: "✂️" },
];

export default function BeforeAfter() {
  return (
    <section id="resultat" className="bg-[var(--background)] py-20">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="text-center font-[family-name:var(--font-heading)] text-3xl font-bold text-[var(--primary)] sm:text-4xl">
          Före & efter — skillnaden syns
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-center text-[var(--foreground)]/70">
          Varje hund får individuell vård hos {business.name}. Se vad våra kunder uppskattar mest.
        </p>
        <div className="mt-14 grid gap-8 sm:grid-cols-3">
          {pairs.map((p) => (
            <article key={p.before} className="rounded-2xl border border-[var(--primary)]/10 bg-white p-6 shadow-sm">
              <span className="text-4xl" aria-hidden>{p.emoji}</span>
              <div className="mt-4 space-y-3">
                <div className="rounded-lg bg-red-50 px-4 py-2 text-sm text-red-800/80">
                  <span className="font-semibold">Före:</span> {p.before}
                </div>
                <div className="rounded-lg bg-[var(--accent)] px-4 py-2 text-sm text-[var(--primary)]">
                  <span className="font-semibold">Efter:</span> {p.after}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
