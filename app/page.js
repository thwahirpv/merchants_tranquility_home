
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Amenities from "@/components/Amenities";
import Gallery from "@/components/Gallery";
import Attractions from "@/components/Attractions";
import Reviews from "@/components/Reviews";
import FAQ from "@/components/FAQ";
import MapSection from "@/components/MapSection";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

export default function Home() {
  return (
    <main className="relative min-h-screen">
      <Navbar />
      <Hero />
      <Amenities />
      <Gallery />
      <Attractions />
      <Reviews />
      <FAQ />
      <MapSection />
      <Footer />
      <WhatsAppButton />
    </main>
  );
}
