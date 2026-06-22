import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Galleri",
  description:
    "Inspireras av vårt arbete – hundtrim och hund-SPA hos Fondelius Tassar i Uppsala.",
};

const galleryItems = [
  {
    title: "Efter bad & klipp",
    gradient: "from-emerald-200 to-emerald-400",
    emoji: "🛁",
  },
  {
    title: "Lugn trimning",
    gradient: "from-amber-100 to-amber-300",
    emoji: "✂️",
  },
  {
    title: "Glad hund",
    gradient: "from-sky-100 to-sky-300",
    emoji: "🐕",
  },
  {
    title: "Kloklipp drop-in",
    gradient: "from-rose-100 to-rose-300",
    emoji: "🐾",
  },
  {
    title: "Trimraser",
    gradient: "from-lime-100 to-lime-300",
    emoji: "🦮",
  },
  {
    title: "SPA-behandling",
    gradient: "from-violet-100 to-violet-300",
    emoji: "💚",
  },
];

export default function GalleryPage() {
  return (
    <>
      <section className="bg-gradient-to-br from-[#1B4332] to-[#2D6A4F] py-20 text-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h1 className="text-4xl font-bold sm:text-5xl">Galleri</h1>
          <p className="mt-6 max-w-2xl text-lg text-emerald-50/90">
            Platshållarbilder i demo-webbplatsen. Följ oss på Instagram och Facebook
            för riktiga bilder från salongen.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {galleryItems.map((item) => (
              <figure
                key={item.title}
                className={`group relative aspect-square overflow-hidden rounded-2xl bg-gradient-to-br ${item.gradient}`}
              >
                <div className="flex h-full flex-col items-center justify-center p-6 text-center transition group-hover:scale-105">
                  <span className="text-6xl" aria-hidden>
                    {item.emoji}
                  </span>
                  <figcaption className="mt-4 text-lg font-semibold text-[#1B4332]/80">
                    {item.title}
                  </figcaption>
                </div>
              </figure>
            ))}
          </div>

          <p className="mt-10 text-center text-sm text-emerald-800/60">
            Bilder i detta galleri är illustrativa platshållare. Inga upphovsrättsskyddade
            bilder används.
          </p>
        </div>
      </section>
    </>
  );
}
