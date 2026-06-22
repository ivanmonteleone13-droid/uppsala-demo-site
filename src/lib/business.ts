export const business = {
  name: "Fondelius Tassar",
  tagline: "Hund-SPA & trim i Uppsala",
  description:
    "Professionell hundtrimning, bad och kloklippning i lugn miljö på Salabacksgatan. En hund i taget, positiva metoder och personlig omsorg sedan 2010.",
  category: "Hundsalong / Husdjursstylist",
  address: {
    street: "Salabacksgatan 3C",
    postalCode: "754 32",
    city: "Uppsala",
    country: "Sverige",
  },
  phone: "070-950 25 52",
  phoneLink: "tel:+46709502552",
  email: "mariafondelius@gmail.com",
  emailLink: "mailto:mariafondelius@gmail.com",
  bookingUrl: "https://www.bokadirekt.se/places/fondelius-tassar-28302",
  facebookUrl: "https://www.facebook.com/fondeliustassartrim",
  instagramUrl: "https://www.instagram.com/fondeliustassar",
  owner: "Maria Fondelius",
  rating: 4.8,
  reviewCount: 696,
  foundedYear: 2010,
  coordinates: {
    lat: 59.8489,
    lng: 17.6389,
  },
  hours: {
    note: "Öppettider uppdateras veckovis. Följ oss på Facebook för aktuella tider.",
    regular: [
      { day: "Måndag", hours: "Stängt" },
      { day: "Tisdag", hours: "10:00 – 16:30" },
      { day: "Onsdag", hours: "10:00 – 16:30" },
      { day: "Torsdag", hours: "Stängt" },
      { day: "Fredag", hours: "Stängt" },
      { day: "Lördag", hours: "Stängt" },
      { day: "Söndag", hours: "Stängt" },
    ],
  },
  usps: [
    {
      title: "En hund i taget",
      description:
        "Lugn miljö utan stress. Varje hund får full uppmärksamhet och anpassad behandling.",
    },
    {
      title: "Positiva metoder",
      description:
        "Vi arbetar med skonsamma, positiva metoder och anpassar oss efter varje individ.",
    },
    {
      title: "Erfaren personal",
      description:
        "Maria har trimmat och badat hundar sedan 2010 med passion och omsorg.",
    },
    {
      title: "Drop-in kloklipp",
      description:
        "Kloklippning finns som drop-in när salongen har öppet – inget bokning krävs.",
    },
  ],
  services: [
    {
      id: "klipp-bad-liten",
      name: "Klipp & bad – liten hund",
      description: "Bad, klippning med maskin och kloklipp för hundar upp till 6 kg.",
      duration: "ca 90 min",
      priceFrom: 900,
      note: "Tovfri päls. Priset varierar efter pälskvalitet och skick.",
    },
    {
      id: "klipp-bad-mellan",
      name: "Klipp & bad – mellanhund",
      description: "Bad, klippning med maskin och kloklipp för hundar 6–12 kg.",
      duration: "ca 120 min",
      priceFrom: 1100,
      note: "Tovfri päls. Priset varierar efter pälskvalitet och skick.",
    },
    {
      id: "klipp-bad-stor",
      name: "Klipp & bad – stor hund",
      description: "Bad, klippning med maskin och kloklipp för hundar från 12 kg.",
      duration: "ca 150 min",
      priceFrom: 1400,
      note: "Tovfri päls. Priset varierar efter pälskvalitet och skick.",
    },
    {
      id: "bad",
      name: "Hundbad",
      description:
        "Professionellt bad för korthåriga och långhåriga hundar i olika storlekar.",
      duration: "45–150 min",
      priceFrom: 500,
      note: "Pris beror på pälstyp och hundens storlek.",
    },
    {
      id: "trim",
      name: "Trimning",
      description:
        "Ryckning av päls för trimraser som tax, terrier och Jack Russell.",
      duration: "ca 90–120 min",
      priceFrom: 950,
      note: "Endast trimraser. Boka i förväg.",
    },
    {
      id: "kloklipp",
      name: "Kloklipp – drop-in",
      description: "Snabb och skonsam kloklippning utan tidsbokning.",
      duration: "Drop-in",
      priceFrom: null,
      note: "Tillgängligt när salongen har öppet.",
    },
  ],
  testimonials: [
    {
      text: "Fantastisk service och min hund kände sig trygg hela besöket. Maria är otroligt kunnig och omsorgsfull.",
      author: "Kundrecension",
      source: "Bokadirekt (offentligt omdöme, parafraserat)",
      rating: 5,
    },
    {
      text: "Bästa hundtrimmen i Uppsala! Alltid nöjd med resultatet och hunden kommer hem ren och fin.",
      author: "Kundrecension",
      source: "Bokadirekt (offentligt omdöme, parafraserat)",
      rating: 5,
    },
    {
      text: "Professionellt bemötande och lugn atmosfär. Perfekt för hundar som kan vara nervösa.",
      author: "Kundrecension",
      source: "Bokadirekt (offentligt omdöme, parafraserat)",
      rating: 5,
    },
  ],
  seoKeywords: [
    "hundtrim Uppsala",
    "hundsalong Uppsala",
    "hundbad Uppsala",
    "kloklipp hund Uppsala",
    "hundfrisör Uppsala",
    "Fondelius Tassar",
    "hundtrimning Salabacksgatan",
    "trimraser Uppsala",
  ],
  brandColors: {
    primary: "#2D6A4F",
    secondary: "#D4A574",
    accent: "#F8F5F0",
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
