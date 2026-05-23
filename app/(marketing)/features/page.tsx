
import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/navbar";
import CTASection from "@/components/section/CTASection";
import FeaturesSection from "@/components/section/FeaturesSection";

export default function FeaturesPage() {
  return (
    <main className="min-h-screen bg-white dark:bg-[#030712]">
      <Navbar />

      <div className="pt-24">
        <FeaturesSection />

        <CTASection />
      </div>

      <Footer />
    </main>
  );
}