import { useEffect, useState } from 'react';
import { FileText, Menu, Moon, Sun, X } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

interface NavbarProps {
  onOpenResume: () => void;
}

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Internships', href: '#internships' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Journey', href: '#journey' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar({ onOpenResume }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHash, setActiveHash] = useState('#home');
  const [darkMode, setDarkMode] = useState(() => {
    try {
      return localStorage.getItem('sg-theme') === 'dark';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    try {
      localStorage.setItem('sg-theme', darkMode ? 'dark' : 'light');
    } catch {
      // Ignore storage errors
    }
  }, [darkMode]);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY + 260;
      for (let i = navLinks.length - 1; i >= 0; i--) {
        const id = navLinks[i].href.slice(1);
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollY) {
          setActiveHash(navLinks[i].href);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-md no-print">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand Wordmark */}
        <a href="#home" className="group flex shrink-0 items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0D2626] font-mono text-xs font-bold tracking-tight text-[#5CE1B8] transition-transform group-hover:scale-105">
            {portfolioData.profile.initials}
          </span>
          <span className="whitespace-nowrap font-display text-base font-bold tracking-tight text-[#0D2626] sm:text-lg">
            {portfolioData.profile.name}
            <span className="text-emerald-600">.</span>
          </span>
        </a>

        {/* Pill-Track Desktop Nav */}
        <nav
          className="hidden items-center gap-0.5 rounded-full border border-slate-200/90 bg-[#F6F8F8] p-1 lg:flex"
          aria-label="Primary Navigation"
        >
          {navLinks.map((link) => {
            const isActive = activeHash === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setActiveHash(link.href)}
                className={`whitespace-nowrap rounded-full px-2.5 py-1.5 text-xs font-semibold transition-all xl:px-3 ${
                  isActive
                    ? 'bg-[#0D2626] text-[#5CE1B8]'
                    : 'text-slate-600 hover:bg-white hover:text-[#0D2626]'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Right Actions: Dark/Light Toggle + Resume Icon Pill + Mobile Menu */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={() => setDarkMode((prev) => !prev)}
            role="switch"
            aria-checked={darkMode}
            title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            aria-label={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            className={`relative inline-flex h-9 w-[72px] shrink-0 items-center overflow-hidden rounded-full border p-1 transition-all duration-300 ${
              darkMode
                ? 'border-white/30 bg-[#1a2424] shadow-inner'
                : 'border-slate-300/90 bg-gradient-to-b from-slate-200/80 to-white shadow-inner'
            }`}
          >
            {/* Horizontal Venetian blind slats that pull across in Dark Mode */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{
                width: darkMode ? '100%' : '0%',
                backgroundImage:
                  'repeating-linear-gradient(to bottom, rgba(226,232,240,0.92) 0px, rgba(226,232,240,0.92) 3px, rgba(148,163,184,0.65) 3px, rgba(148,163,184,0.65) 4.5px)',
              }}
            />

            {/* Subtle light-mode vertical window guide */}
            {!darkMode && (
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-1.5 right-4 w-px bg-slate-300/60"
              />
            )}

            {/* Sliding circular thumb with Sun / Moon icon */}
            <span
              className={`relative z-10 flex h-7 w-7 items-center justify-center rounded-full border bg-white shadow-md transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                darkMode
                  ? 'translate-x-[36px] border-slate-200 text-[#0D2626]'
                  : 'translate-x-0 border-slate-200/80 text-slate-700'
              }`}
            >
              {darkMode ? <Moon className="h-3.5 w-3.5" /> : <Sun className="h-3.5 w-3.5" />}
            </span>
          </button>

          <button
            type="button"
            onClick={onOpenResume}
            title="View & Download Resume PDF"
            aria-label="View & Download Resume PDF"
            className="inline-flex h-10 items-center gap-2 rounded-full border border-[#0D2626] bg-[#0D2626] px-4 text-xs font-bold text-white transition-colors hover:bg-[#123333]"
          >
            <FileText className="h-4 w-4 text-[#5CE1B8]" />
            <span className="hidden xl:inline">Resume</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-slate-700 lg:hidden"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 lg:hidden">
          <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3">
            {navLinks.map((link) => {
              const isActive = activeHash === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => {
                    setActiveHash(link.href);
                    setMobileOpen(false);
                  }}
                  className={`rounded-xl px-3 py-2 text-sm font-semibold transition-colors ${
                    isActive
                      ? 'bg-[#0D2626] text-[#5CE1B8]'
                      : 'text-slate-700 hover:bg-[#F6F8F8] hover:text-[#0D2626]'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}
