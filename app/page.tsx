import { Navigation } from "@/components/landing/navigation";
import { HeroSection } from "@/components/landing/hero-section";
import { FeaturesSection } from "@/components/landing/features-section";
import { HowItWorksSection } from "@/components/landing/how-it-works-section";
import { InfrastructureSection } from "@/components/landing/infrastructure-section";
import { PatientStorySection } from "@/components/landing/patient-story-section";
import { PhysicianStorySection } from "@/components/landing/physician-story-section";
import { SocialGallerySection } from "@/components/landing/social-gallery-section";
import { FooterSection } from "@/components/landing/footer-section";

export default function Home() {
  return (
    <main className="relative min-h-screen">
      <Navigation />
      <HeroSection />
      <FeaturesSection />
      <HowItWorksSection />
      <InfrastructureSection />
      <PatientStorySection />
      <PhysicianStorySection />
      <SocialGallerySection />
      <FooterSection />
    </main>
  );
}
