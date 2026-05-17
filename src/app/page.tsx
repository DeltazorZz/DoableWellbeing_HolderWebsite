import Navbar from "@/components/layout/Navbar";
import HeroSection from "@/components/home/HeroSection";
import FeatureStrip from "@/components/home/FeatureStrip";
import MissionSection from "@/components/home/MissionSection";
import ServicesSection from "@/components/home/ServicesSection";
import ContactSection from "@/components/home/ContactSection";

export default function Home() {
  return (
    <main id="home" className="min-h-screen bg-[#fdfdfb]">
      <Navbar />
      <HeroSection />
      <FeatureStrip />
      <MissionSection />
      <ServicesSection />
      <ContactSection />
    </main>
  );
}