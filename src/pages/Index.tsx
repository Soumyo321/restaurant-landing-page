import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Menu } from "@/components/Menu";
import { Gallery } from "@/components/Gallery";
import { Reserve } from "@/components/Reserve";
import { Footer } from "@/components/Footer";

const Index = () => {
  return (
    <main className="min-h-screen overflow-x-hidden">
      <Hero />
      <About />
      <Menu />
      <Gallery />
      <Reserve />
      <Footer />
    </main>
  );
};

export default Index;
