import type { Metadata } from "next";
import { Playfair_Display } from "next/font/google";
import { Nunito } from "next/font/google";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import JsonLd from "@/components/JsonLd";
import StickyMobileBar from "@/components/StickyMobileBar";
import { business } from "@/lib/business";
import { getSiteUrl } from "@/lib/site";
import "./globals.css";

const fontHeading = Playfair_Display({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["700"],
});
const fontBody = Nunito({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${business.name} – ${business.tagline} | ${business.rating}★`,
    template: `%s | ${business.name}`,
  },
  description: business.description,
  keywords: [...business.seoKeywords],
  authors: [{ name: business.owner }],
  openGraph: {
    type: "website",
    locale: "sv_SE",
    url: siteUrl,
    siteName: business.name,
    title: `${business.name} – ${business.tagline}`,
    description: business.description,
  },
  robots: { index: true, follow: true },
  alternates: { canonical: siteUrl },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="sv" className={`${fontHeading.variable} ${fontBody.variable} h-full`}>
      <head><JsonLd /></head>
      <body className="flex min-h-full flex-col antialiased">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <StickyMobileBar />
      </body>
    </html>
  );
}
