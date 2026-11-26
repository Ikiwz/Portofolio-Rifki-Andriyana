import Navbar from "./components/Navbar";
import HeroBento from "./components/HeroBento";
import ProjectsSection from "./components/ProjectsSection";
import ExperienceSection from "./components/ExperienceSection";
import SkillsBento from "./components/SkillsBento";
import ContactSection from "./components/ContactSection";

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <HeroBento />
        <ProjectsSection />
        <ExperienceSection />
        <SkillsBento />
        <ContactSection />
      </main>
    </div>
  );
}
