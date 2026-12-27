import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { SkillsSection } from './components/SkillsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { InternshipsSection } from './components/InternshipsSection';
import { CertificationsSection } from './components/CertificationsSection';
import { JourneySection } from './components/JourneySection';
import { AchievementsSection } from './components/AchievementsSection';
import { EducationSection } from './components/EducationSection';
import { FaqSection } from './components/FaqSection';
import { ResumeContactSection } from './components/ResumeContactSection';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { LoadingScreen } from './components/LoadingScreen';

export function App() {
  const openResume = () => {
    window.open('/Sanjana_Gudwar_Resume.pdf', '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="min-h-screen overflow-x-clip bg-[#F6F8F8] text-[#0F172A]">
      <LoadingScreen />
      <ScrollProgressBar />
      <Navbar onOpenResume={openResume} />
      <main>
        {/* 1. Home & 2. About */}
        <HeroSection onOpenResume={openResume} />
        {/* 3. Skills */}
        <SkillsSection />
        {/* 4. Projects */}
        <ProjectsSection />
        {/* 5. Internships */}
        <InternshipsSection />
        {/* 6. Certifications */}
        <CertificationsSection />
        {/* 7. Journey & Write-ups */}
        <JourneySection />
        {/* 8. Achievements */}
        <AchievementsSection />
        {/* 9. Education */}
        <EducationSection />
        {/* 9b. FAQ */}
        <FaqSection />
        {/* 10. Contact & Resume */}
        <ResumeContactSection onOpenResume={openResume} />
      </main>
    </div>
  );
}

export default App;
