import { AboutSection } from "./components/AboutSection";
import { ContactSection } from "./components/ContactSection";
import { FinalCtaSection } from "./components/FinalCtaSection";
import { Footer } from "./components/Footer";
import { HeroSection } from "./components/HeroSection";
import { Navbar } from "./components/Navbar";
import { PortfolioSection } from "./components/PortfolioSection";
import { ProcessSection } from "./components/ProcessSection";
import { ServicesSection } from "./components/ServicesSection";
import { TestimonialsSection } from "./components/TestimonialsSection";
import { siteConfig } from "./content/siteContent";

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  name: siteConfig.businessName,
  description:
    "Professional lawn care, landscape design, and outdoor transformations in Fort Collins, Colorado.",
  areaServed: siteConfig.serviceArea,
  telephone: siteConfig.phoneDisplay,
  address: {
    "@type": "PostalAddress",
    addressLocality: siteConfig.shortCity,
    addressRegion: "CO",
    addressCountry: "US"
  },
  serviceType: [
    "Lawn Maintenance",
    "Landscape Design",
    "Mulch and Rock Installation",
    "Seasonal Yard Cleanup",
    "Tree and Shrub Trimming",
    "Sod Installation"
  ]
};

function App() {
  return (
    <div className="bg-organic-glow">
      {/* Structured data helps search engines understand local service intent. */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />

      {/* Sticky conversion-focused navigation */}
      <Navbar />

      <main>
        {/* Hero sets the core offer and primary call to action. */}
        <HeroSection />
        <ServicesSection />
        <AboutSection />
        <PortfolioSection />
        <ProcessSection />
        <TestimonialsSection />
        <FinalCtaSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}

export default App;
