import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import ProfessionalBackground from "@/components/ProfessionalBackground";
import Services from "@/components/Services";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import OurOffice from "@/components/OurOffice";
import CTABanner from "@/components/CTABanner";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <ProfessionalBackground />
        <Services />
        <Testimonials />
        <FAQ />
        <OurOffice />
        <CTABanner />
      </main>
      <Footer />
    </>
  );
}
