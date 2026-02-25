import Hero from "@/components/landing/hero";
import Features from "@/components/landing/features";
import HowItWorks from "@/components/landing/how-it-works";
import AdBanner from "@/components/ads/ad-banner";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Features />
      <div className="container mx-auto px-4 py-8">
        <AdBanner slot="footer" />
      </div>
      <HowItWorks />
    </>
  );
}
