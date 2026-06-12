import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import FeaturedProducts from "@/components/FeaturedProducts";
import About from "@/components/About";
import Lookbook from "@/components/Lookbook";
import CallToAction from "@/components/CallToAction";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <FeaturedProducts />
        <About />
        <Lookbook />
        <CallToAction />
      </main>
      <Footer />
    </>
  );
}
