import { business } from "@/lib/business";
import TrustBadges from "@/components/TrustBadges";

export default function Hero() {
  const heroImage = "heroImage" in business ? business.heroImage : null;

  return (
    <section id="hem" className="relative overflow-hidden bg-[var(--dark)] text-white">
      {heroImage ? (
        <>
          <img
            src={heroImage}
            alt={`${business.name} — hundtrim och hund-SPA i Uppsala`}
            className="absolute inset-0 h-full w-full object-cover"
            fetchPriority="high"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[var(--dark)]/70 via-[var(--primary)]/60 to-[var(--dark)]/90" aria-hidden />
        </>
      ) : (
        <div className="absolute inset-0 bg-gradient-to-b from-[var(--primary)]/80 to-[var(--dark)]" aria-hidden />
      )}
      <div className="relative mx-auto max-w-5xl px-4 py-24 text-center sm:px-6 sm:py-32">
        <span className="text-6xl" aria-hidden>🐾</span>
        <p className="mt-6 text-sm font-semibold uppercase tracking-[0.3em] text-[var(--secondary)]">
          {business.rating}★ · {business.reviewCount}+ omdömen
        </p>
        <h1 className="mt-4 font-[family-name:var(--font-heading)] text-5xl font-bold leading-tight sm:text-7xl">
          Där tassar får
          <span className="mt-2 block text-[var(--secondary)]">SPA-känsla i Uppsala</span>
        </h1>
        <p className="mx-auto mt-8 max-w-2xl text-lg text-white/85">{business.description}</p>
        <TrustBadges />
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a href={business.bookingUrl} target="_blank" rel="noopener noreferrer"
            className="rounded-full bg-[var(--secondary)] px-10 py-4 font-semibold text-[var(--dark)] shadow-xl transition hover:scale-105">
            {business.bookingLabel}
          </a>
          <a href={business.phoneLink}
            className="rounded-full border-2 border-white/40 px-10 py-4 font-semibold backdrop-blur transition hover:bg-white/10">
            Ring {business.phone}
          </a>
        </div>
      </div>
      <svg className="relative -mb-px w-full text-[var(--background)]" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden>
        <path fill="currentColor" d="M0,40 C360,100 720,0 1080,50 C1260,70 1380,60 1440,40 L1440,80 L0,80 Z" />
      </svg>
    </section>
  );
}
