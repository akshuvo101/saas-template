
import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/navbar";
import CTASection from "@/components/section/CTASection";
import FAQSection from "@/components/section/FAQSection";
import FeaturesSection from "@/components/section/FeaturesSection";
import HeroSection from "@/components/section/hero";
import PricingSection from "@/components/section/PricingSection";
import TestimonialsSection from "@/components/section/TestimonialsSection";

export default function HomePage() {
  return (
    <main className="min-h-screen overflow-hidden bg-white transition-colors duration-300 dark:bg-[#030712]">
      <Navbar />

      <HeroSection />

      <FeaturesSection />

      <PricingSection />

      <TestimonialsSection />

      <FAQSection />

      <CTASection />

      <Footer />
    </main>
  );
}