import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { StickyContactBar } from "@/components/layout/StickyContactBar";
import { Hero } from "@/components/sections/Hero";
import { TrustStrip } from "@/components/sections/TrustStrip";
import { ServicesOverview } from "@/components/sections/ServicesOverview";
import { DecorativeTechniques } from "@/components/sections/DecorativeTechniques";
import { MouldingsPanels } from "@/components/sections/MouldingsPanels";
import { Process } from "@/components/sections/Process";
import { Gallery } from "@/components/sections/Gallery";
import { ContactSection } from "@/components/sections/ContactSection";
import { Marquee } from "@/components/effects/Marquee";
import { marqueeTerms } from "@/content/copy";

export default function HomePage() {
  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        <Marquee items={marqueeTerms} />
        <TrustStrip />
        <ServicesOverview />
        <DecorativeTechniques />
        <MouldingsPanels />
        <Process />
        <Gallery />
        <ContactSection />
      </main>
      <Footer />
      <StickyContactBar />
    </>
  );
}
