import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Logistics from "@/components/Logistics";
import Geography from "@/components/Geography";
import CTA from "@/components/CTA";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Page() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Logistics />
        <Geography />
        <CTA />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
