import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/navbar";
import BentoSection from "@/components/section/BentoSection";
import CTASection from "@/components/section/CTASection";
import FAQSection from "@/components/section/FAQSection";
import FeaturesSection from "@/components/section/FeaturesSection";
import HeroSection from "@/components/section/hero";
import PricingSection from "@/components/section/PricingSection";
import TestimonialsSection from "@/components/section/TestimonialsSection";
import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden">
      <Navbar />
      <HeroSection />
      <FeaturesSection />
      <BentoSection />
      <TestimonialsSection />
      <PricingSection />
      <FAQSection />
      <CTASection />
      <Footer />
    </main>
  );
}
