import {
  ArrowDown,
  ArrowRight,
  Code2,
  FileText,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  User,
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

interface HeroSectionProps {
  onOpenResume: () => void;
}

export function HeroSection({ onOpenResume }: HeroSectionProps) {
  const { profile, socials } = portfolioData;

  const aboutGridItems = [
    {
      icon: User,
      label: 'Name',
      value: profile.name,
    },
    {
      icon: Mail,
      label: 'Email',
      value: profile.email,
      href: `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}`,
      external: true,
      noWrap: true,
    },
    {
      icon: Phone,
      label: 'Phone',
      value: profile.phone,
      href: `tel:${profile.phone.replace(/\s+/g, '')}`,
      noWrap: true,
    },
    {
      icon: MapPin,
      label: 'Location',
      value: profile.location,
    },
    {
      icon: GraduationCap,
      label: 'Education',
      value: 'B.Tech Computer Engineer (3rd Year)',
    },
    {
      icon: Code2,
      label: 'Core Focus',
      value: 'Java & DSA • Full-Stack • AI/ML',
    },
  ];

  return (
    <>
      {/* 1. Home Section: Plain Solid Dark Teal (#0D2626), zero shadows */}
      <section
        id="home"
        className="flex min-h-[calc(100vh-66px)] flex-col justify-between bg-[#0D2626] text-white"
      >
        <div className="mx-auto grid w-full max-w-7xl flex-1 grid-cols-1 items-center gap-10 px-4 py-10 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
          {/* Left Column: High-Craft Editorial Typography */}
          <div className="flex flex-col items-start text-left lg:col-span-7">
            <div className="inline-flex items-center gap-3">
              <span className="h-[2px] w-9 bg-[#5CE1B8]" />
              <p className="font-mono text-sm font-semibold uppercase tracking-[0.24em] text-[#D9F9EE] sm:text-base">
                Hey, I am
              </p>
            </div>

            {/* Name strictly on ONE big crisp line */}
            <h1 className="mt-3 font-display text-5xl font-bold leading-[1.04] tracking-tight text-[#5CE1B8] sm:whitespace-nowrap sm:text-6xl xl:text-[4.45rem]">
              Sanjana Gudwar
            </h1>

            <p className="mt-4 font-display text-2xl font-semibold leading-snug tracking-tight text-white sm:text-3xl xl:text-[2.3rem]">
              {profile.headlineAccent}
            </p>

            <p className="mt-5 max-w-xl text-lg leading-relaxed text-slate-200 sm:text-[1.25rem]">
              Full-stack developer focused on{' '}
              <span className="font-semibold text-white">backend systems</span>,{' '}
              <span className="font-semibold text-white">clean interfaces</span>, and{' '}
              <span className="font-semibold text-white">scalable applications</span>.
            </p>

            <div className="mt-5 border-l-2 border-[#5CE1B8] pl-4">
              <p className="text-lg font-medium leading-relaxed text-[#D9F9EE] sm:text-xl">
                I turn ideas into working solutions:{' '}
                <span className="font-semibold text-[#5CE1B8]">think, code, build, repeat.</span>
              </p>
            </div>

            {/* Direct Clickable Account Icons (Gmail, GitHub, LinkedIn) + Resume Symbol */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}`}
                target="_blank"
                rel="noreferrer"
                title={`Email ${profile.email} in Gmail`}
                aria-label="Compose Email in Gmail"
                className="inline-flex h-12 items-center gap-2 rounded-xl border border-white/20 bg-[#091B1B] px-3.5 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:border-[#5CE1B8] hover:text-[#5CE1B8]"
              >
                <Mail className="h-5 w-5 text-[#5CE1B8]" />
                <span className="hidden sm:inline">Gmail</span>
              </a>

              <a
                href={socials.github}
                target="_blank"
                rel="noreferrer"
                title="GitHub Profile"
                aria-label="Open GitHub Profile"
                className="inline-flex h-12 items-center gap-2 rounded-xl border border-white/20 bg-[#091B1B] px-3.5 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:border-[#5CE1B8] hover:text-[#5CE1B8]"
              >
                <Github className="h-5 w-5 text-[#5CE1B8]" />
                <span className="hidden sm:inline">GitHub</span>
              </a>

              <a
                href={socials.linkedin}
                target="_blank"
                rel="noreferrer"
                title="LinkedIn Profile"
                aria-label="Open LinkedIn Profile"
                className="inline-flex h-12 items-center gap-2 rounded-xl border border-white/20 bg-[#091B1B] px-3.5 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:border-[#5CE1B8] hover:text-[#5CE1B8]"
              >
                <Linkedin className="h-5 w-5 text-[#5CE1B8]" />
                <span className="hidden sm:inline">LinkedIn</span>
              </a>

              {profile.resumePdfUrl ? (
                <a
                  href={profile.resumePdfUrl}
                  target="_blank"
                  rel="noreferrer"
                  title="Open Resume"
                  aria-label="Open Resume"
                  className="inline-flex h-12 items-center gap-2 rounded-xl border border-white/20 bg-[#091B1B] px-3.5 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:border-[#5CE1B8] hover:text-[#5CE1B8]"
                >
                  <FileText className="h-5 w-5 text-[#5CE1B8]" />
                  <span className="hidden sm:inline">Resume</span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={onOpenResume}
                  title="Open Resume"
                  aria-label="Open Resume"
                  className="inline-flex h-12 items-center gap-2 rounded-xl border border-white/20 bg-[#091B1B] px-3.5 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:border-[#5CE1B8] hover:text-[#5CE1B8]"
                >
                  <FileText className="h-5 w-5 text-[#5CE1B8]" />
                  <span className="hidden sm:inline">Resume</span>
                </button>
              )}
            </div>
          </div>

          {/* Right Column: Clean Enlarged Portrait + Left-Aligned Caption Below */}
          <div className="flex items-center justify-center lg:col-span-5 lg:justify-end">
            <div className="w-full max-w-[430px]">
              <div className="overflow-hidden rounded-3xl border border-white/25 bg-[#123333]">
                <img
                  src={profile.photoUrl}
                  alt={profile.name}
                  className="aspect-[4/5] w-full object-cover object-top"
                />
              </div>
              <p className="mt-3 text-left font-mono text-sm font-semibold uppercase tracking-[0.2em] text-[#D9F9EE]">
                Computer Engineer
              </p>
            </div>
          </div>
        </div>

        {/* Clean Bottom Scroll & Section Quick-Jump Bar */}
        <div className="mx-auto w-full max-w-7xl px-4 pb-5 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-4">
            <a
              href="#about"
              className="inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.2em] text-slate-300 transition-colors hover:text-[#5CE1B8]"
            >
              <ArrowDown className="h-4 w-4 text-[#5CE1B8]" />
              Scroll to explore
            </a>

            <div className="hidden items-center gap-5 font-mono text-xs uppercase tracking-[0.16em] text-slate-300 sm:flex">
              <a href="#skills" className="transition-colors hover:text-[#5CE1B8]">
                Skills →
              </a>
              <a href="#projects" className="transition-colors hover:text-[#5CE1B8]">
                Projects →
              </a>
              <a href="#contact" className="transition-colors hover:text-[#5CE1B8]">
                Contact →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. About Section: Larger ABOUT ME heading + balanced 50/50 alignment with zero dead space */}
      <section id="about" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        {/* Full-width Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3.5">
            <span className="h-[2.5px] w-8 bg-[#0D2626]" />
            <span className="font-mono text-lg font-extrabold uppercase tracking-[0.22em] text-[#0D2626] sm:text-xl">
              About Me
            </span>
            <span className="h-[2.5px] w-8 bg-[#0D2626]" />
          </div>

          <h2 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-[#0F172A] sm:text-5xl">
            Get to know <span className="text-emerald-700">me</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Narrative (50% width) */}
          <div className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-6">
            <div className="space-y-4 text-lg leading-relaxed text-slate-600 sm:text-[1.1rem]">
              {profile.aboutStory.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            <div className="mt-7 border-t border-slate-100 pt-5">
              <a
                href="#journey"
                className="inline-flex items-center gap-2 rounded-full border border-[#0D2626]/15 bg-[#EAF5F1] px-5 py-2.5 text-sm font-semibold text-[#0D2626] transition-colors hover:border-[#0D2626] hover:bg-[#0D2626] hover:text-[#5CE1B8]"
              >
                More About Me
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Right 2x3 Structured Personal Details Panel (Equal 50% width) */}
          <div className="flex items-center rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-6">
            <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2">
              {aboutGridItems.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="flex items-start gap-2.5 rounded-2xl border border-slate-100 bg-[#F6F8F8] p-3.5 transition-colors hover:border-emerald-700/30"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#D9F9EE] text-[#0D2626]">
                      <Icon className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <span className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                        {item.label}
                      </span>
                      {item.href ? (
                        <a
                          href={item.href}
                          target={item.external ? '_blank' : undefined}
                          rel={item.external ? 'noreferrer' : undefined}
                          className={`mt-0.5 block text-[12.5px] font-bold leading-snug text-[#0D2626] hover:text-emerald-700 ${
                            item.noWrap ? 'sm:whitespace-nowrap' : ''
                          }`}
                        >
                          {item.value}
                        </a>
                      ) : (
                        <span className="mt-0.5 block text-[12.5px] font-bold leading-snug text-[#0D2626]">
                          {item.value}
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
