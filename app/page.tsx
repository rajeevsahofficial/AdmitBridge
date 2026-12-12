import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Programmes from "@/components/Programmes";
import WhyChoose from "@/components/WhyChoose";
import Process from "@/components/Process";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Stats from "@/components/Stats";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main">
        <Hero />
        <Stats/>
        <Programmes />
        <WhyChoose />
        <Process />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
