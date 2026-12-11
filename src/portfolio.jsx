import { HelmetProvider } from "react-helmet-async";
import { SEO } from "./components/SEO";
import { Header, Hero } from "./components/Header";
import { ResearchSection } from "./components/ResearchSection";
import { PublicationsSection } from "./components/PublicationsSection";
import { NewsSection } from "./components/NewsSection";
import { EducationSection } from "./components/EducationSection";
import { ExperienceSection } from "./components/ExperienceSection";
import { TeachingSection } from "./components/TeachingSection";
import { ProjectsSection } from "./components/ProjectsSection";
import { AwardsSection } from "./components/AwardsSection";
import { SkillsSection } from "./components/SkillsSection";
import { Footer } from "./components/Footer";
import { BackToTop } from "./components/BackToTop";
import { ScrollReveal } from "./components/ScrollReveal";
import { CVPreviewProvider } from "./components/CVPreview";
import { contact } from "./data/profile";

function Portfolio() {
  return (
    <CVPreviewProvider>
      <div className="bg-white text-gray-800 font-sans min-h-screen flex flex-col dark:bg-gray-950 dark:text-gray-200 transition-colors">
        <SEO
          title={`${contact.name} | AI Researcher, Smart Health & Trustworthy AI | Towson University`}
          description="Almustapha (Abdullahi) Wakili is a Ph.D. candidate in Information Technology on the Computer Science track at Towson University, researching trustworthy AI for smart and connected health: WiFi CSI sensing, federated medical imaging, digital twins, and IoMT security. Publications, CV, and contact."
        />
        <Header />
        <main id="main-content" className="container mx-auto max-w-4xl px-6 md:px-8 py-8 flex-1">
          <Hero />
          <ResearchSection />
          <PublicationsSection />
          <ExperienceSection />
          <TeachingSection />
          <NewsSection />
          <EducationSection />
          <ProjectsSection />
          <AwardsSection />
          <SkillsSection />
        </main>
        <Footer />
        <BackToTop />
        <ScrollReveal />
      </div>
    </CVPreviewProvider>
  );
}

export default function App() {
  return (
    <HelmetProvider>
      <Portfolio />
    </HelmetProvider>
  );
}
