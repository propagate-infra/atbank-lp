import { About } from "@/components/About";
import { CategoryLinks } from "@/components/CategoryLinks";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { ImageStrip } from "@/components/ImageStrip";
import { Initiatives } from "@/components/Initiatives";
import { News } from "@/components/News";
import { Products } from "@/components/Products";

export default function Page() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <ImageStrip />
        <div className="md:hidden">
          <Initiatives />
        </div>
        <Products />
        <div className="hidden md:block">
          <Initiatives />
        </div>
        <News />
        <CategoryLinks />
      </main>
      <Footer />
    </>
  );
}
