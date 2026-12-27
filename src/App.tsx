import { useEffect } from 'react';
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

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll('main > section'));
    // Keep hero (#home) immediately visible on first paint
    sections.forEach((sec) => {
      if (sec.id !== 'home') {
        sec.classList.add('reveal-section');
      }
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );

    sections.forEach((sec) => {
      if (sec.id !== 'home') {
        observer.observe(sec);
      }
    });

    return () => observer.disconnect();
  }, []);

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
