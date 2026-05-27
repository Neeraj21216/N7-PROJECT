import Navbar from "@/components/layout/Navbar";
import HeroSection from "@/sections/HeroSection";
import TrustedBrands from "@/sections/TrustedBrands";
import SolutionsSection from "@/sections/SolutionsSection";
import CB7Section from "@/sections/CB7Section";
import TickerBanner from "@/sections/TickerBanner";
import N7Section from "@/sections/N7Section";
import N7CTABanner from "@/sections/N7CTABanner";
import InsightsSection from "@/sections/InsightsSection";
import CaseStudiesSection from "@/sections/CaseStudiesSection";
import CTASection from "@/sections/CTASection";
import FooterSection from "@/sections/FooterSection";

export default function Home() {
  return (
    <main className="bg-[#050D14]">
      <Navbar />
      <HeroSection />
      <TrustedBrands />
      <SolutionsSection />
      <CB7Section />
      <TickerBanner />
      <N7Section />
      <N7CTABanner />
      <InsightsSection />
      <CaseStudiesSection />
      <CTASection />
      <FooterSection />
    </main>
  );
}
