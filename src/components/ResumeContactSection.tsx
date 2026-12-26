import { useState } from 'react';
import {
  ArrowUp,
  Check,
  Code,
  Copy,
  Download,
  ExternalLink,
  FileText,
  FolderGit2,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Send,
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { ContourPattern } from './ContourPattern';

interface ResumeContactSectionProps {
  onOpenResume: () => void;
}

export function ResumeContactSection({ onOpenResume }: ResumeContactSectionProps) {
  const [copied, setCopied] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [messageText, setMessageText] = useState('');
  const { profile, socials } = portfolioData;

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      senderName.trim() ? `Portfolio Inquiry from ${senderName.trim()}` : 'Portfolio Inquiry'
    );
    const body = encodeURIComponent(messageText.trim() || 'Hi Sanjana, I saw your portfolio and would love to connect!');
    window.open(
      `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}&su=${subject}&body=${body}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const socialItems = [
    {
      name: 'GitHub',
      handle: '@sanjanagudwar-design',
      url: socials.github,
      icon: FolderGit2,
    },
    {
      name: 'LinkedIn',
      handle: socials.linkedin ? 'View Profile' : 'Ready to link URL',
      url: socials.linkedin,
      icon: Linkedin,
    },
    {
      name: 'LeetCode',
      handle: socials.leetcode ? 'View Problem Stats' : 'Java & DSA Practice (add URL)',
      url: socials.leetcode,
      icon: Code,
    },
  ];

  return (
    <>
      {/* Resume CTA Banner (inspired by On Consult's "Figma file included" highlight card) */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-7 shadow-sm sm:p-10">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D9F9EE] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#0D2626]">
                <FileText className="h-3.5 w-3.5" />
                Resume / CV
              </span>
              <h2 className="mt-3 font-display text-2xl font-extrabold text-[#0D2626] sm:text-3xl">
                Downloadable PDF Resume Ready for Recruiters
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
                Preview my structured one-page engineering resume or export directly to PDF—covering
                projects, skills, published Zenodo research, and academic background.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
              {profile.resumePdfUrl ? (
                <a
                  href={profile.resumePdfUrl}
                  download
                  className="inline-flex items-center gap-2 rounded-xl bg-[#0D2626] px-5 py-3 text-sm font-bold text-[#5CE1B8] shadow-sm hover:bg-[#123333]"
                >
                  <Download className="h-4 w-4" />
                  Download PDF
                </a>
              ) : (
                <button
                  type="button"
                  onClick={onOpenResume}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#0D2626] px-5 py-3 text-sm font-bold text-[#5CE1B8] shadow-sm hover:bg-[#123333]"
                >
                  <Download className="h-4 w-4" />
                  Preview &amp; Save PDF
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Contact & Quick Message Block */}
      <section id="contact" className="mx-auto max-w-7xl px-4 pb-14 pt-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-forest-contours p-7 text-white sm:p-10 lg:p-12">
          <ContourPattern className="opacity-20" />

          <div className="relative grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-6">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#5CE1B8]/30 bg-[#5CE1B8]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#5CE1B8]">
                <span className="h-2 w-2 animate-pulse rounded-full bg-[#5CE1B8]" />
                Available for Internships &amp; Collabs
              </span>
              <h2 className="mt-4 font-display text-3xl font-extrabold leading-tight sm:text-4xl">
                Let’s build something <span className="text-[#5CE1B8]">meaningful</span> together.
              </h2>
              <p className="mt-3 max-w-lg text-sm leading-relaxed text-slate-300 sm:text-base">
                Open to software engineering internships, hackathon collaborations, and full-stack or
                AI/ML projects.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#5CE1B8] px-5 py-3 text-sm font-bold text-[#0D2626] transition-colors hover:bg-[#47CFA5]"
                >
                  <Mail className="h-4 w-4" />
                  {profile.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-4 py-3 text-xs font-semibold text-white transition-colors hover:bg-white/10"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-[#5CE1B8]" />
                      Copied!
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 text-[#5CE1B8]" />
                      Copy Email
                    </>
                  )}
                </button>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {socialItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <a
                      key={item.name}
                      href={item.url}
                      target="_blank"
                      rel="noreferrer"
                      className="group flex items-center justify-between rounded-2xl border border-white/15 bg-white/5 px-4 py-3 transition-all hover:-translate-y-0.5 hover:border-[#5CE1B8]/60 hover:bg-white/10"
                    >
                      <div className="flex items-center gap-2.5">
                        <Icon className="h-4 w-4 text-[#5CE1B8]" />
                        <span className="text-sm font-bold text-white">{item.name}</span>
                      </div>
                      <ExternalLink className="h-3.5 w-3.5 text-[#5CE1B8]/70 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#5CE1B8]" />
                    </a>
                  );
                })}
              </div>

              <p className="mt-5 inline-flex items-center gap-1.5 text-xs text-slate-300">
                <MapPin className="h-3.5 w-3.5 text-[#5CE1B8]" />
                {profile.location}
              </p>
            </div>

            {/* Interactive Quick Message Form */}
            <form
              onSubmit={handleSendMessage}
              className="rounded-2xl border border-white/15 bg-white/[0.06] p-6 backdrop-blur-sm lg:col-span-6 sm:p-7"
            >
              <h3 className="font-display text-xl font-bold text-white">Send a quick message</h3>
              <p className="mt-1 text-xs text-slate-300">
                Opens Gmail compose pre-filled and ready to send.
              </p>

              <div className="mt-5 space-y-4">
                <div>
                  <label htmlFor="contact-name" className="block font-mono text-[11px] font-bold uppercase tracking-wider text-[#5CE1B8]">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="e.g. Alex from Tech Team"
                    className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#091B1B]/70 px-4 py-2.5 text-sm text-white placeholder-slate-400 outline-none transition-colors focus:border-[#5CE1B8]"
                  />
                </div>
                <div>
                  <label htmlFor="contact-msg" className="block font-mono text-[11px] font-bold uppercase tracking-wider text-[#5CE1B8]">
                    Message
                  </label>
                  <textarea
                    id="contact-msg"
                    rows={4}
                    value={messageText}
                    onChange={(e) => setMessageText(e.target.value)}
                    placeholder="Hi Sanjana, I'd love to discuss an internship / collaboration..."
                    className="mt-1.5 w-full resize-none rounded-xl border border-white/15 bg-[#091B1B]/70 px-4 py-2.5 text-sm text-white placeholder-slate-400 outline-none transition-colors focus:border-[#5CE1B8]"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#5CE1B8] px-5 py-3 text-sm font-bold text-[#0D2626] transition-colors hover:bg-[#47CFA5]"
                >
                  <Send className="h-4 w-4" />
                  Send via Gmail
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      <footer className="mt-10 bg-[#0D2626] text-white no-print">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
            {/* Brand Column */}
            <div className="md:col-span-5">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#5CE1B8] font-display text-base font-extrabold text-[#0D2626]">
                  {profile.initials}
                </span>
                <span className="font-display text-xl font-extrabold tracking-tight text-white">
                  {profile.name}<span className="text-[#5CE1B8]">.</span>
                </span>
              </div>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-300">
                B.Tech Computer Engineering student building reliable backend systems, clean interfaces, and scalable AI-driven web applications.
              </p>
              <p className="mt-3 inline-flex items-center gap-1.5 text-xs text-slate-400">
                <MapPin className="h-3.5 w-3.5 text-[#5CE1B8]" />
                {profile.location}
              </p>
            </div>

            {/* Quick Links */}
            <div className="md:col-span-4">
              <h4 className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#5CE1B8]">
                Quick Links
              </h4>
              <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm text-slate-300">
                {[
                  { label: 'Home', href: '#home' },
                  { label: 'About', href: '#about' },
                  { label: 'Skills', href: '#skills' },
                  { label: 'Services', href: '#services' },
                  { label: 'Projects', href: '#projects' },
                  { label: 'White Papers', href: '#whitepapers' },
                  { label: 'Education', href: '#education' },
                  { label: 'Contact', href: '#contact' },
                ].map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="transition-colors hover:text-[#5CE1B8]"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Connect Column */}
            <div className="md:col-span-3">
              <h4 className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#5CE1B8]">
                Connect
              </h4>
              <div className="mt-4 flex flex-wrap gap-2.5">
                <a
                  href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}`}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Gmail"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-[#5CE1B8] transition-colors hover:border-[#5CE1B8] hover:bg-[#5CE1B8] hover:text-[#0D2626]"
                >
                  <Mail className="h-4 w-4" />
                </a>
                <a
                  href="https://wa.me/918626057735"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="WhatsApp"
                  title="WhatsApp"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-[#5CE1B8] transition-colors hover:border-[#5CE1B8] hover:bg-[#5CE1B8] hover:text-[#0D2626]"
                >
                  <MessageCircle className="h-4 w-4" />
                </a>
                <a
                  href={socials.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-[#5CE1B8] transition-colors hover:border-[#5CE1B8] hover:bg-[#5CE1B8] hover:text-[#0D2626]"
                >
                  <FolderGit2 className="h-4 w-4" />
                </a>
                <a
                  href={socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-[#5CE1B8] transition-colors hover:border-[#5CE1B8] hover:bg-[#5CE1B8] hover:text-[#0D2626]"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
                <a
                  href={socials.leetcode}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LeetCode"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-[#5CE1B8] transition-colors hover:border-[#5CE1B8] hover:bg-[#5CE1B8] hover:text-[#0D2626]"
                >
                  <Code className="h-4 w-4" />
                </a>
                <button
                  type="button"
                  onClick={onOpenResume}
                  aria-label="Resume"
                  title="Resume"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-[#5CE1B8] transition-colors hover:border-[#5CE1B8] hover:bg-[#5CE1B8] hover:text-[#0D2626]"
                >
                  <FileText className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row">
            <p>
              © {new Date().getFullYear()} {profile.name}. Built with React, TypeScript &amp; Tailwind CSS.
            </p>
            <a
              href="#home"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 font-semibold text-white transition-colors hover:border-[#5CE1B8] hover:text-[#5CE1B8]"
            >
              Back to top
              <ArrowUp className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
