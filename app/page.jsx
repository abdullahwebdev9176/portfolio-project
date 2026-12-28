// import GithubActivity from "@/components/homeComponents/GithubActivity";
import Testimonials from "@/components/homeComponents/Testimonials";
import { siteUrl, title, description } from "./site";
import TechnologyStrip from "@/components/homeComponents/TechnologyStrip";
import AboutSection from "@/components/homeComponents/AboutSection";
import ContactFormSection from "@/components/homeComponents/ContactFormSection";
import HeroSection from "@/components/homeComponents/HeroSection";
import OfferSection from "@/components/homeComponents/OfferSection";
import SkillsSection from "@/components/homeComponents/SkillsSection";
import ProjectSection from "@/components/homeComponents/ProjectSection";

export const metadata = {
  alternates: { canonical: "/" },
  openGraph: { type: "website", url: siteUrl, title, description },
};

const profile = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  mainEntity: {
    "@type": "Person",
    name: "Muhammad Abdullah",
    jobTitle: "Full Stack Developer",
    url: siteUrl,
    sameAs: [
      "https://github.com/abdullahverse9176",
      "https://www.linkedin.com/in/abdullah-fullstackdev/",
    ],
  },
};

export default function Home() {
  return (
    <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-12">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(profile) }} />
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
