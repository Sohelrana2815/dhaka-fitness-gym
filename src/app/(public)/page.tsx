import AboutSection from "@/components/home/About";
import ContactSection from "@/components/home/Contact";
import HeroSection from "@/components/home/Hero";
import PricingSection from "@/components/home/Pricing";
import ReviewsSection from "@/components/home/Reviews";
import TrainerSection from "@/components/home/Trainer";
import Transformation from "@/components/home/Transformation";

export default function HomePage() {
  return (
    <>
      <main>
        <HeroSection />
        <AboutSection />
        <TrainerSection />
        <Transformation />
        <PricingSection />
        <ReviewsSection />
        <ContactSection />
      </main>
    </>
  );
}
