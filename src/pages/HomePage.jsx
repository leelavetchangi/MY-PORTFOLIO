import AboutSection from "../components/AboutSection.jsx";
import CertificatesSection from "../components/CertificatesSection.jsx";
import ContactSection from "../components/ContactSection.jsx";
import Hero from "../components/Hero.jsx";
import JourneySection from "../components/JourneySection.jsx";
import ProjectsSection from "../components/ProjectsSection.jsx";
import SkillsSection from "../components/SkillsSection.jsx";

function HomePage() {
  return (
    <main id="main-content" tabIndex={-1}>
      <Hero />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <JourneySection />
      <CertificatesSection />
      <ContactSection />
    </main>
  );
}

export default HomePage;
