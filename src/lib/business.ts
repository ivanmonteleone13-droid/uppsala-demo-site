export const business = {
  name: "Fondelius Tassar",
  tagline: "Hund-SPA & trim i Uppsala",
  description: "Professionell hundtrimning, bad och kloklippning i lugn miljö på Salabacksgatan. En hund i taget, positiva metoder och personlig omsorg sedan 2010.",
  category: "Lokal verksamhet",
  address: {
    street: "Salabacksgatan 3C",
    postalCode: "754 32",
    city: "Uppsala",
    country: "Sverige",
  },
  phone: "070-950 25 52",
  phoneLink: "tel:+46709502552",
  email: "mariafondelius@gmail.com" as string | null,
  emailLink: "mailto:mariafondelius@gmail.com" as string | null,
  bookingUrl: "https://www.bokadirekt.se/places/fondelius-tassar-28302",
  bookingLabel: "Boka på Bokadirekt",
  facebookUrl: "https://www.facebook.com/fondeliustassartrim" as string | null,
  instagramUrl: "https://www.instagram.com/fondeliustassar" as string | null,
  websiteUrl: "https://fondeliustassar.se/hundspa/" as string | null,
  logoImage: "/images/logo.jpg" as string | null,
  heroImage: "/images/hero.jpg",
  aboutImage: "/images/gallery-3.jpg",
  owner: "Maria Fondelius",
  rating: 4.8,
  reviewCount: 696,
  foundedYear: 2010,
  coordinates: { lat: 59.8489, lng: 17.6389 },
  hours: {
    note: "Ring gärna innan besök.",
    regular: [
      { day: "Måndag", hours: "10:00 – 17:00" },
      { day: "Tisdag", hours: "10:00 – 17:00" },
      { day: "Onsdag", hours: "10:00 – 17:00" },
      { day: "Torsdag", hours: "10:00 – 17:00" },
      { day: "Fredag", hours: "10:00 – 17:00" },
      { day: "Lördag", hours: "Stängt" },
      { day: "Söndag", hours: "Stängt" },
    ],
  },
  trustBadges: [
    { label: "4.8 på Bokadirekt", icon: "star" },
    { label: "696+ omdömen", icon: "reviews" },
    { label: "Uppsala centrum", icon: "location" },
    { label: "🐾 Pet Spa", icon: "student" },
  ],
  usps: [
    {
      title: "Kvalitet",
      description: "Professionell service hos Fondelius Tassar.",
    },
    {
      title: "Erfarenhet",
      description: "696+ nöjda kunder.",
    },
    {
      title: "Centralt läge",
      description: "På Salabacksgatan 3C i Uppsala.",
    },
  ],
  services: [
    {
      id: "klipp-bad-liten",
      name: "Klipp & bad – liten hund",
      icon: "✂️",
      description: "Bad, klippning med maskin och kloklipp för hundar upp till 6 kg.",
      duration: "Varierar",
      priceFrom: 900,
      note: "Kontakta oss för aktuella priser.",
    },
    {
      id: "klipp-bad-mellan",
      name: "Klipp & bad – mellanhund",
      icon: "💇",
      description: "Bad, klippning med maskin och kloklipp för hundar 6–12 kg.",
      duration: "Varierar",
      priceFrom: 1100,
      note: "Kontakta oss för aktuella priser.",
    },
    {
      id: "klipp-bad-stor",
      name: "Klipp & bad – stor hund",
      icon: "⭐",
      description: "Bad, klippning med maskin och kloklipp för hundar från 12 kg.",
      duration: "Varierar",
      priceFrom: 1400,
      note: "Kontakta oss för aktuella priser.",
    },
    {
      id: "bad",
      name: "Hundbad",
      icon: "🎯",
      description: "Professionellt bad för korthåriga och långhåriga hundar i olika storlekar.",
      duration: "Varierar",
      priceFrom: null,
      note: "Kontakta oss för aktuella priser.",
    },
    {
      id: "trim",
      name: "Trimning",
      icon: "✨",
      description: "Ryckning av päls för trimraser som tax, terrier och Jack Russell.",
      duration: "Varierar",
      priceFrom: null,
      note: "Kontakta oss för aktuella priser.",
    },
    {
      id: "kloklipp",
      name: "Kloklipp – drop-in",
      icon: "💈",
      description: "Snabb och skonsam kloklippning utan tidsbokning.",
      duration: "Varierar",
      priceFrom: null,
      note: "Kontakta oss för aktuella priser.",
    },
  ],
  gallery: [
    { id: 1, label: "Hundtrim & bad", image: "/images/gallery-1.jpg" },
    { id: 2, label: "Salongen", image: "/images/gallery-2.jpg" },
    { id: 3, label: "Trimresultat", image: "/images/gallery-3.jpg" },
    { id: 4, label: "Välvårdad päls", image: "/images/gallery-4.jpg" },
    { id: 5, label: "Hund-SPA", image: "/images/hero.jpg" },
  ],
  testimonials: [
    {
      text: "Buster är lätt att lämna hos Maria då relationen dem emellan är väldigt bra. Marias hjälpsamma attityd värmer, lätt att komma fram till en lösning med tid etc. känns väldigt bra.",
      author: "Tord N.",
      source: "Bokadirekt",
      sourceUrl: "https://www.bokadirekt.se/places/fondelius-tassar-28302",
      rating: 5,
      date: "2026-06-21",
    },
    {
      text: "Väldigt duktig, hon kan sin sak och är väldigt bra med djuren samt har alltid ett trevligt bemötande mot både djuret och dess ägare.",
      author: "Mirra R.",
      source: "Bokadirekt",
      sourceUrl: "https://www.bokadirekt.se/places/fondelius-tassar-28302",
      rating: 5,
      date: "2026-06-17",
    },
    {
      text: "Bättre ställe för hundtrim dår man leta efter.",
      author: "Christina N.",
      source: "Bokadirekt",
      sourceUrl: "https://www.bokadirekt.se/places/fondelius-tassar-28302",
      rating: 5,
      date: "2026-06-09",
    },
    {
      text: "Nelly blev superfin som alltid! ❤️🐶 bästa hundfrisören! 🙏🏻",
      author: "Henrik O.",
      source: "Bokadirekt",
      sourceUrl: "https://www.bokadirekt.se/places/fondelius-tassar-28302",
      rating: 5,
      date: "2026-06-08",
    },
  ],
  about: {
    headline: "Om Fondelius Tassar",
    paragraphs: [
      "Professionell hundtrimning, bad och kloklippning i lugn miljö på Salabacksgatan. En hund i taget, positiva metoder och personlig omsorg sedan 2010.",
    ],
  },
  faq: [
    {
      question: "Var ligger Fondelius Tassar?",
      answer: "Vi finns på Salabacksgatan 3C, 754 32 Uppsala.",
    },
    {
      question: "Hur bokar jag tid hos Fondelius Tassar?",
      answer: "Boka via Bokadirekt eller ring 070-950 25 52.",
    },
    {
      question: "Vad säger kunder om Fondelius Tassar?",
      answer: "Vi har 4.8 i snittbetyg baserat på 696+ recensioner.",
    },
    {
      question: "Vilka öppettider har ni?",
      answer: "Ring gärna innan besök.",
    },
    {
      question: "Kan jag avboka min tid?",
      answer: "Ja, via Bokadirekt kan du hantera din bokning.",
    },
    {
      question: "Tar ni emot alla hundraser?",
      answer: "Ja, vi trimmar de flesta raser. Trimraser bokas separat.",
    },
    {
      question: "Finns drop-in för kloklipp?",
      answer: "Ja, kloklippning finns som drop-in när salongen har öppet.",
    },
  ],
  seoKeywords: [
    "Fondelius Tassar",
    "Fondelius Tassar Uppsala",
    "Uppsala pet_spa",
  ],
  brandColors: {
    primary: "#2D6A4F",
    secondary: "#D4A574",
    accent: "#F0FFF4",
    dark: "#1B4332",
  },
} as const;

export function getFullAddress() {
  const { street, postalCode, city } = business.address;
  return `${street}, ${postalCode} ${city}`;
}

export function getMapsEmbedUrl() {
  const query = encodeURIComponent(getFullAddress());
  return `https://www.google.com/maps?q=${query}&output=embed`;
}

export function getMapsLink() {
  const query = encodeURIComponent(getFullAddress());
  return `https://www.google.com/maps/search/?api=1&query=${query}`;
}

export function formatPrice(amount: number | null) {
  if (amount === null) return "Pris på förfrågan";
  return `från ${amount} kr`;
}
