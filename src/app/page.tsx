import Hero from "@/components/Hero";
import BeforeAfter from "@/components/BeforeAfter";
import ServicesSection from "@/components/ServicesSection";
import Process from "@/components/Process";
import ReviewsCarousel from "@/components/ReviewsCarousel";
import FAQ from "@/components/FAQ";
import ContactSection from "@/components/ContactSection";
import FinalCTA from "@/components/FinalCTA";

export default function HomePage() {
  return (
    <>
      <Hero />
      <BeforeAfter />
      <ServicesSection />
      <Process />
      <ReviewsCarousel />
      <FAQ />
      <ContactSection />
      <FinalCTA />
    </>
  );
}
