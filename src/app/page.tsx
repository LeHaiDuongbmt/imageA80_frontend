import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import FeaturesSection from "@/components/FeaturesSection";
import Gallery from "@/components/Gallery";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[hsl(225,15%,6%)] text-white overflow-x-hidden" data-design-id="main-page">
      <Navbar />
      <HeroSection />
      <FeaturesSection />
      <Gallery />
      <Contact />
      <Footer />
    </main>
  );
}
