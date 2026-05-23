
import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/navbar";
import CTASection from "@/components/section/CTASection";
import PricingSection from "@/components/section/PricingSection";

export default function PricingPage() {
  return (
    <main className="min-h-screen bg-white dark:bg-[#030712]">
      <Navbar />

      <div className="pt-24">
        <PricingSection />

        <CTASection />
      </div>

      <Footer />
    </main>
  );
}