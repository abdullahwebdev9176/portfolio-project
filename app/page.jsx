// import GithubActivity from "@/components/homeComponents/GithubActivity";
import Testimonials from "@/components/homeComponents/Testimonials";
import StructuredData from "@/components/StructuredData";
import { author, pageMetadata, title, description } from "./site";
import TechnologyStrip from "@/components/homeComponents/TechnologyStrip";
import AboutSection from "@/components/homeComponents/AboutSection";
import ContactFormSection from "@/components/homeComponents/ContactFormSection";
import HeroSection from "@/components/homeComponents/HeroSection";
import OfferSection from "@/components/homeComponents/OfferSection";
import SkillsSection from "@/components/homeComponents/SkillsSection";
import ProjectSection from "@/components/homeComponents/ProjectSection";

export const metadata = pageMetadata("/", title, description);

const profile = {
  "@type": "ProfilePage",
  mainEntity: {
    ...author,
    jobTitle: "Full Stack Developer",
    address: { "@type": "PostalAddress", addressLocality: "Islamabad", addressCountry: "PK" },
    knowsAbout: ["React", "Next.js", "Node.js", "Shopify", "Python", "MongoDB"],
    sameAs: [
      "https://github.com/abdullahverse9176",
      "https://www.linkedin.com/in/abdullah-fullstackdev/",
    ],
  },
};

export default function Home() {
  return (
    <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-12">
      <StructuredData data={profile} />
      <HeroSection />
      <TechnologyStrip />
      <ProjectSection />
      <AboutSection />
      <OfferSection />
      <SkillsSection />
      {/* <GithubActivity /> */}
      <Testimonials />
      <ContactFormSection />
    </div>
  );
}
