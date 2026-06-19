import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Features from "@/components/Features";
import MenuSection from "@/components/MenuSection";
import Deals from "@/components/Deals";
import Story from "@/components/Story";
import Visit from "@/components/Visit";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative overflow-x-clip">
      <Navbar />
      <Hero />
      <Marquee />
      <Features />
      <MenuSection />
      <Deals />
      <Story />
      <Visit />
      <Footer />
    </main>
  );
}
