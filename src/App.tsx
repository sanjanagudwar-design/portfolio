import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { SkillsSection } from './components/SkillsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { InternshipsSection } from './components/InternshipsSection';
import { CertificationsSection } from './components/CertificationsSection';
import { JourneySection } from './components/JourneySection';
import { AchievementsSection } from './components/AchievementsSection';
import { EducationSection } from './components/EducationSection';
import { ResumeContactSection } from './components/ResumeContactSection';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { LoadingScreen } from './components/LoadingScreen';

export function App() {
  const openResume = () => {
    window.open('/Sanjana_Gudwar_Resume.pdf', '_blank', 'noopener,noreferrer');
  };

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // Smooth scroll-scrubbed parallax drift on Hero portrait
      const heroImg = document.querySelector('#home img');
      if (heroImg) {
        gsap.to(heroImg, {
          yPercent: 10,
          ease: 'none',
          scrollTrigger: {
            trigger: '#home',
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      // Scroll-triggered storytelling reveals for every section below Hero
      const sections = gsap.utils.toArray<HTMLElement>('main > section:not(#home)');
      sections.forEach((sec) => {
        gsap.from(sec, {
          opacity: 0,
          y: 36,
          duration: 0.75,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: sec,
            start: 'top 84%',
            once: true,
          },
        });

        // Subtle staggered card reveal inside each section
        const cards = sec.querySelectorAll('article');
        if (
          cards.length > 0 &&
          sec.id !== 'certifications' &&
          sec.id !== 'journey' &&
          sec.id !== 'achievements'
        ) {
          gsap.from(cards, {
            opacity: 0,
            y: 24,
            duration: 0.6,
            stagger: 0.08,
            ease: 'power2.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: sec,
              start: 'top 78%',
              once: true,
            },
          });
        }
      });

      // Horizontal sweep-in for Certifications cards when dashboard opens
      const certCards = gsap.utils.toArray<HTMLElement>('#certifications article');
      if (certCards.length > 0) {
        gsap.from(certCards, {
          opacity: 0,
          x: 70,
          duration: 0.7,
          stagger: 0.06,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: '#certifications',
            start: 'top 78%',
            once: true,
          },
        });
      }

      // Horizontal sweep-in for Published White Papers shelf when dashboard opens
      const paperCards = gsap.utils.toArray<HTMLElement>('#whitepapers article');
      if (paperCards.length > 0) {
        gsap.from(paperCards, {
          opacity: 0,
          x: -70,
          duration: 0.75,
          stagger: 0.09,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: '#whitepapers',
            start: 'top 82%',
            once: true,
          },
        });
      }

      // Horizontal sweep-in for Achievements cards when dashboard opens
      const achievementCards = gsap.utils.toArray<HTMLElement>('#achievements article');
      if (achievementCards.length > 0) {
        gsap.from(achievementCards, {
          opacity: 0,
          x: 70,
          duration: 0.7,
          stagger: 0.05,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: '#achievements',
            start: 'top 80%',
            once: true,
          },
        });
      }
    });

    // Real-time 3D cursor-tilt effect on all portfolio cards (Projects, Certs, White Papers, Achievements)
    const cards = Array.from(document.querySelectorAll<HTMLElement>('main article'));
    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    const cleanups: Array<() => void> = [];
    if (canHover) {
      cards.forEach((card) => {
        card.classList.add('card-3d-tilt');

        const handleMove = (e: MouseEvent) => {
          const rect = card.getBoundingClientRect();
          const x = e.clientX - rect.left;
          const y = e.clientY - rect.top;
          const rx = ((y - rect.height / 2) / (rect.height / 2)) * -6;
          const ry = ((x - rect.width / 2) / (rect.width / 2)) * 6;
          card.style.setProperty('--rx', `${rx.toFixed(2)}deg`);
          card.style.setProperty('--ry', `${ry.toFixed(2)}deg`);
          card.style.setProperty('--mx', `${((x / rect.width) * 100).toFixed(1)}%`);
          card.style.setProperty('--my', `${((y / rect.height) * 100).toFixed(1)}%`);
        };

        const handleLeave = () => {
          card.style.setProperty('--rx', '0deg');
          card.style.setProperty('--ry', '0deg');
        };

        card.addEventListener('mousemove', handleMove);
        card.addEventListener('mouseleave', handleLeave);
        cleanups.push(() => {
          card.removeEventListener('mousemove', handleMove);
          card.removeEventListener('mouseleave', handleLeave);
        });
      });
    }

    return () => {
      ctx.revert();
      cleanups.forEach((fn) => fn());
    };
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
        {/* 10. Contact & Resume */}
        <ResumeContactSection onOpenResume={openResume} />
      </main>
    </div>
  );
}

export default App;
