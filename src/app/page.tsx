import { About } from "@/components/About";
import { CTA } from "@/components/CTA";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";
import { Partners } from "@/components/Partners";
import { Relationships } from "@/components/Relationships";
import { Services } from "@/components/Services";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <Hero />
        <About />
        <Services />
        <Partners />
        <Relationships />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
