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
  const [senderEmail, setSenderEmail] = useState('');
  const [messageText, setMessageText] = useState('');
  const [sending, setSending] = useState(false);
  const [sentStatus, setSentStatus] = useState<'idle' | 'success' | 'gmail' | 'error'>('idle');
  const { profile, socials } = portfolioData;

  const gmailComposeHref = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    profile.email
  )}&su=${encodeURIComponent(
    senderName.trim() ? `Portfolio Message from ${senderName.trim()}` : 'New Portfolio Message'
  )}&body=${encodeURIComponent(
    `Name: ${senderName.trim() || 'Portfolio Visitor'}\nEmail: ${senderEmail.trim() || 'Not provided'}\n\n${messageText.trim()}`
  )}`;

  const whatsappHref = `https://wa.me/918626057735?text=${encodeURIComponent(
    `Hi Sanjana, I'm ${senderName.trim() || 'a visitor'} (${senderEmail.trim() || 'no email'}): ${messageText.trim()}`
  )}`;

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!messageText.trim()) return;

    const accessKey = profile.web3formsAccessKey?.trim();
    if (!accessKey) {
      window.open(gmailComposeHref, '_blank', 'noopener,noreferrer');
      setSentStatus('gmail');
      return;
    }

    setSending(true);
    setSentStatus('idle');
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: accessKey,
          name: senderName.trim() || 'Portfolio Visitor',
          email: senderEmail.trim(),
          replyto: senderEmail.trim(),
          subject: senderName.trim()
            ? `Portfolio Message from ${senderName.trim()}`
            : 'New Portfolio Message',
          message: messageText.trim(),
        }),
      });
      const data = await res.json();
      if (res.ok && data?.success) {
        setSentStatus('success');
        setSenderName('');
        setSenderEmail('');
        setMessageText('');
      } else {
        setSentStatus('error');
      }
    } catch {
      setSentStatus('error');
    } finally {
      setSending(false);
    }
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
                Delivered directly to my Gmail inbox — no popup or email app required.
              </p>

              <div className="mt-5 space-y-4">
                <div>
                  <label htmlFor="contact-name" className="block font-mono text-[11px] font-bold uppercase tracking-wider text-[#5CE1B8]">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="e.g. Alex from Tech Team"
                    className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#091B1B]/70 px-4 py-2.5 text-sm text-white placeholder-slate-400 outline-none transition-colors focus:border-[#5CE1B8]"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="block font-mono text-[11px] font-bold uppercase tracking-wider text-[#5CE1B8]">
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#091B1B]/70 px-4 py-2.5 text-sm text-white placeholder-slate-400 outline-none transition-colors focus:border-[#5CE1B8]"
                  />
                </div>
                <div>
                  <label htmlFor="contact-msg" className="block font-mono text-[11px] font-bold uppercase tracking-wider text-[#5CE1B8]">
                    Message
                  </label>
                  <textarea
                    id="contact-msg"
                    rows={3}
                    required
                    value={messageText}
                    onChange={(e) => setMessageText(e.target.value)}
                    placeholder="Hi Sanjana, I'd love to discuss an internship / collaboration..."
                    className="mt-1.5 w-full resize-none rounded-xl border border-white/15 bg-[#091B1B]/70 px-4 py-2.5 text-sm text-white placeholder-slate-400 outline-none transition-colors focus:border-[#5CE1B8]"
                  />
                </div>
                <button
                  type="submit"
                  disabled={sending}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#5CE1B8] px-5 py-3 text-sm font-bold text-[#0D2626] transition-colors hover:bg-[#47CFA5] disabled:opacity-60"
                >
                  <Send className="h-4 w-4" />
                  {sending ? 'Sending...' : 'Send Message'}
                </button>
                {sentStatus === 'success' && (
                  <p className="rounded-xl bg-[#5CE1B8]/15 px-3.5 py-2 text-center text-xs font-semibold text-[#5CE1B8]">
                    Message delivered to Sanjana’s Gmail inbox! Thank you.
                  </p>
                )}
                {sentStatus === 'gmail' && (
                  <div className="rounded-xl bg-[#5CE1B8]/15 px-3.5 py-2.5 text-center text-xs font-semibold text-[#5CE1B8]">
                    <p>Gmail compose opened with your message — click Send inside Gmail, or reach out directly:</p>
                    <div className="mt-2 flex flex-wrap justify-center gap-3 underline">
                      <a href={gmailComposeHref} target="_blank" rel="noreferrer">
                        Open in Gmail
                      </a>
                      <a href={whatsappHref} target="_blank" rel="noreferrer">
                        Send on WhatsApp
                      </a>
                    </div>
                  </div>
                )}
                {sentStatus === 'error' && (
                  <div className="rounded-xl bg-rose-500/20 px-3.5 py-2.5 text-center text-xs font-semibold text-rose-200">
                    <p>Direct send failed. Send instantly via Gmail or WhatsApp:</p>
                    <div className="mt-1.5 flex flex-wrap justify-center gap-3 underline">
                      <a href={gmailComposeHref} target="_blank" rel="noreferrer">
                        Open in Gmail
                      </a>
                      <a href={whatsappHref} target="_blank" rel="noreferrer">
                        Send on WhatsApp
                      </a>
                    </div>
                  </div>
                )}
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
                  title="Chat on WhatsApp"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-[#5CE1B8] transition-colors hover:border-[#25D366] hover:bg-[#25D366] hover:text-[#0D2626]"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                    className="h-4 w-4"
                  >
                    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.8 14.21c-.24.68-1.41 1.3-1.95 1.38-.5.07-1.13.11-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.94-4.37-.14-.19-1.18-1.57-1.18-2.99 0-1.42.75-2.12 1.01-2.41.27-.29.58-.36.77-.36.19 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.82 2 .89 2.15.07.14.12.31.02.5-.1.19-.14.31-.29.48-.14.17-.3.38-.43.51-.14.14-.29.3-.13.58.17.29.74 1.22 1.59 1.98 1.09.97 2.01 1.27 2.3 1.42.29.14.46.12.63-.07.17-.19.72-.84.91-1.13.19-.29.39-.24.65-.14.27.1 1.69.8 1.98.94.29.14.48.22.55.34.07.12.07.7-.17 1.38z" />
                  </svg>
                </a>
                <a
                  href={socials.instagram}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                  title="Instagram (@sanjana_gudwar)"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-[#5CE1B8] transition-colors hover:border-[#E1306C] hover:bg-[#E1306C] hover:text-white"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    className="h-4 w-4"
                  >
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                  </svg>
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
