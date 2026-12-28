import AboutSection from "@/components/homeComponents/AboutSection";
import ContactFormSection from "@/components/homeComponents/ContactFormSection";
import HeroSection from "@/components/homeComponents/HeroSection";
import OfferSection from "@/components/homeComponents/OfferSection";
import SkillsSection from "@/components/homeComponents/SkillsSection";
import ProjectSection from "@/components/homeComponents/ProjectSection";

export default function Home() {
  return (
    <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-12">
      <HeroSection />
      <ProjectSection />
      <AboutSection />
      <OfferSection />
      <SkillsSection />
      <ContactFormSection />
    </div>
  );
}
