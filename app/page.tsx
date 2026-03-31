import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import About from "@/components/About";
import Showcase from "@/components/Showcase";
import Stats from "@/components/Stats";
import AppCTA from "@/components/AppCta";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Services />
        <About />
        <Showcase />
        <Stats />
        <AppCTA />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
