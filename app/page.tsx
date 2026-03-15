import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { WhoWeAre } from "@/components/WhoWeAre";
import { Services } from "@/components/Services";
import { DetailedServices } from "@/components/DetailedServices";
import { Portfolio } from "@/components/Portfolio";
import { Results } from "@/components/Results";
import { Testimonials } from "@/components/Testimonials";
import { WhyTKMedia } from "@/components/WhyTKMedia";
import { CTA } from "@/components/CTA";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative bg-[#050505] min-h-screen">
      <Navbar />
      <Hero />
      <WhoWeAre />
      <Services />
      <DetailedServices />
      <Portfolio />
      <Results />
      <Testimonials />
      <WhyTKMedia />
      <CTA />
      <Footer />
    </main>
  );
}

