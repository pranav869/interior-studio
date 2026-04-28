import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import Partners from "@/components/Partners";
import Process from "@/components/Process";
import WhyUs from "@/components/WhyUs";
import ManufacturingUnit from "@/components/ManufacturingUnit";
import Footer from "@/components/Footer";
import {
  CustomCursor,
  TopBar,
  Navbar,
  Gallery,
  PartnerTestimonials,
  CTA,
  Contact,
  ProjectVideos,
  WhatsAppButton,
} from "@/components/ClientComponents";

export default function Home() {
  return (
    <>
      <TopBar />
      <CustomCursor />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Partners />
        <Gallery />
        <Process />
        <WhyUs />
        <PartnerTestimonials />
        <ManufacturingUnit />
        <ProjectVideos />
        <CTA />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
