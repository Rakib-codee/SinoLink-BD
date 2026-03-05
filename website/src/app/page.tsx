import HeroSection from "@/components/HeroSection";
import HowItWorksSection from "@/components/HowItWorksSection";
import ServicesSection from "@/components/ServicesSection";
import ProductsSection from "@/components/ProductsSection";
import WhyChooseUsSection from "@/components/WhyChooseUsSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import CTABanner from "@/components/CTABanner";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <HowItWorksSection />
      <ServicesSection />
      <ProductsSection />
      <WhyChooseUsSection />
      <TestimonialsSection />
      <CTABanner />

      {/* JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            name: "SinoLink BD",
            description: "China to Bangladesh product sourcing agent",
            address: {
              "@type": "PostalAddress",
              addressLocality: "Dhaka",
              addressCountry: "BD",
            },
            telephone: "+8801XXXXXXXXX",
            url: "https://sinolinkbd.com",
          }),
        }}
      />
    </>
  );
}
