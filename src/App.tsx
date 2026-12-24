import { useState } from 'react';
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
import { ResumeModal } from './components/ResumeModal';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { LoadingScreen } from './components/LoadingScreen';

export function App() {
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <div className="min-h-screen overflow-x-clip bg-[#F6F8F8] text-[#0F172A]">
      <LoadingScreen />
      <ScrollProgressBar />
      <Navbar onOpenResume={() => setResumeOpen(true)} />
      <main>
        {/* 1. Home & 2. About */}
        <HeroSection onOpenResume={() => setResumeOpen(true)} />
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
        <ResumeContactSection onOpenResume={() => setResumeOpen(true)} />
      </main>
      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}

export default App;
