import { BackToTop } from "@/components/back-to-top";
import { BusinessSection } from "@/components/business-section";
import { ClosingSection } from "@/components/closing-section";
import { ContactIntentProvider } from "@/components/contact-intent";
import { ContactSection } from "@/components/contact-section";
import { ExoOsSection } from "@/components/exo-os-section";
import { FactorySection } from "@/components/factory-section";
import { FaqSection } from "@/components/faq-section";
import { Hero } from "@/components/hero";
import { InsightsSection } from "@/components/insights-section";
import { LifestyleSection } from "@/components/lifestyle-section";
import { MarketsSection } from "@/components/markets-section";
import { Marquee } from "@/components/marquee";
import { PlatformSection } from "@/components/platform-section";
import { RevealObserver } from "@/components/reveal-observer";
import { RoadmapSection } from "@/components/roadmap-section";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { SpecsSection } from "@/components/specs-section";
import { StructuredData } from "@/components/structured-data";
import { TeamSection } from "@/components/team-section";
import { TechnologySection } from "@/components/technology-section";

export default function HomePage() {
  return (
    <ContactIntentProvider>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
        <Hero />
        <Marquee />
        <PlatformSection />
        <TechnologySection />
        <LifestyleSection />
        <SpecsSection />
        <BusinessSection />
        <ExoOsSection />
        <FactorySection />
        <RoadmapSection />
        <MarketsSection />
        <InsightsSection />
        <TeamSection />
        <FaqSection />
        <ContactSection />
        <ClosingSection />
      </main>
      <SiteFooter />
      <BackToTop />
      <RevealObserver />
      <StructuredData />
    </ContactIntentProvider>
  );
}
