import { useState } from 'react';
import {
  Bot,
  Box,
  Brain,
  Clock,
  Code2,
  Database,
  FileCode2,
  Flame,
  GitBranch,
  Globe,
  Layers,
  Layout,
  Lightbulb,
  MessageSquare,
  Network,
  Palette,
  PenTool,
  Search,
  Send,
  Server,
  Sparkles,
  Terminal,
  Users,
  Wrench,
  Zap,
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const skillIconMap: Record<string, { icon: typeof Code2; badgeColor: string }> = {
  Java: { icon: Code2, badgeColor: 'bg-orange-50 text-orange-600' },
  Python: { icon: Terminal, badgeColor: 'bg-sky-50 text-sky-700' },
  JavaScript: { icon: FileCode2, badgeColor: 'bg-amber-50 text-amber-600' },
  SQL: { icon: Database, badgeColor: 'bg-teal-50 text-teal-700' },
  HTML5: { icon: Globe, badgeColor: 'bg-orange-50 text-orange-600' },
  CSS3: { icon: Layout, badgeColor: 'bg-blue-50 text-blue-600' },
  React: { icon: Layers, badgeColor: 'bg-cyan-50 text-cyan-700' },
  'Tailwind CSS': { icon: Layout, badgeColor: 'bg-sky-50 text-sky-600' },
  'Spring Boot': { icon: Server, badgeColor: 'bg-green-50 text-green-700' },
  'REST APIs': { icon: Network, badgeColor: 'bg-blue-50 text-blue-700' },
  'Node.js': { icon: Server, badgeColor: 'bg-emerald-50 text-emerald-700' },
  MongoDB: { icon: Database, badgeColor: 'bg-emerald-50 text-emerald-700' },
  Firebase: { icon: Flame, badgeColor: 'bg-amber-50 text-amber-600' },
  Git: { icon: GitBranch, badgeColor: 'bg-orange-50 text-orange-600' },
  GitHub: { icon: GitBranch, badgeColor: 'bg-slate-100 text-slate-800' },
  'VS Code': { icon: Code2, badgeColor: 'bg-blue-50 text-blue-600' },
  Postman: { icon: Send, badgeColor: 'bg-orange-50 text-orange-600' },
  Netlify: { icon: Globe, badgeColor: 'bg-teal-50 text-teal-700' },
  Base44: { icon: Wrench, badgeColor: 'bg-indigo-50 text-indigo-700' },
  Docker: { icon: Box, badgeColor: 'bg-sky-50 text-sky-700' },
  'Prompt Engineering': { icon: Brain, badgeColor: 'bg-purple-50 text-purple-700' },
  'Claude API': { icon: Bot, badgeColor: 'bg-amber-50 text-amber-700' },
  'Gemini API': { icon: Sparkles, badgeColor: 'bg-indigo-50 text-indigo-600' },
  'OpenAI API': { icon: Bot, badgeColor: 'bg-emerald-50 text-emerald-700' },
  Figma: { icon: PenTool, badgeColor: 'bg-rose-50 text-rose-600' },
  Canva: { icon: Palette, badgeColor: 'bg-cyan-50 text-cyan-700' },
  'Adobe Photoshop / Illustrator': { icon: Palette, badgeColor: 'bg-indigo-50 text-indigo-700' },
  SEO: { icon: Search, badgeColor: 'bg-emerald-50 text-emerald-700' },
  'DSA (Java)': { icon: Network, badgeColor: 'bg-emerald-50 text-emerald-700' },
};

const softSkills = [
  { icon: MessageSquare, label: 'Communication', badgeColor: 'bg-teal-50 text-teal-700' },
  { icon: Brain, label: 'Problem Solving', badgeColor: 'bg-purple-50 text-purple-700' },
  { icon: Users, label: 'Teamwork & Collaboration', badgeColor: 'bg-sky-50 text-sky-700' },
  { icon: Zap, label: 'Adaptability', badgeColor: 'bg-amber-50 text-amber-600' },
  { icon: Clock, label: 'Time Management', badgeColor: 'bg-emerald-50 text-emerald-700' },
  { icon: Lightbulb, label: 'Product Thinking', badgeColor: 'bg-rose-50 text-rose-600' },
];

const services = [
  {
    title: 'Web Development',
    description: 'Responsive and interactive websites.',
    image: '/services/web-development.jpg',
  },
  {
    title: 'Full-Stack Development',
    description: 'Frontend, backend, APIs and databases.',
    image: '/services/fullstack-development.jpg',
  },
  {
    title: 'Graphic Design',
    description: 'Logos, posters, banners and branding.',
    image: '/services/graphic-design.jpg',
  },
  {
    title: 'UI/UX Design',
    description: 'Website and mobile app interface design.',
    image: '/services/uiux-design.jpg',
  },
];

export function SkillsSection() {
  const [selectedGroup, setSelectedGroup] = useState<string>('all');

  const visibleSkills =
    selectedGroup === 'all'
      ? portfolioData.skillGroups.flatMap((g) => g.items.map((name) => ({ name, group: g.title })))
      : (portfolioData.skillGroups.find((g) => g.id === selectedGroup)?.items || []).map(
          (name) => ({
            name,
            group: portfolioData.skillGroups.find((g) => g.id === selectedGroup)?.title || '',
          })
        );

  return (
    <section id="skills" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      {/* Technical Skills — clean soft-tinted card with single-line icon chips matching reference */}
      <div className="rounded-3xl border border-emerald-900/10 bg-[#EAF5F1] p-6 sm:p-9">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-[2px] w-7 bg-[#0D2626]" />
              <span className="font-mono text-sm font-extrabold uppercase tracking-[0.2em] text-[#0D2626]">
                My Skills
              </span>
              <span className="h-[2px] w-7 bg-[#0D2626]" />
            </div>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">
              Technical <span className="text-emerald-700">Skills</span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-slate-600 sm:text-[15px]">
            Here are the technologies, tools, and AI APIs I work with to build reliable solutions.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-6 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedGroup('all')}
            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
              selectedGroup === 'all'
                ? 'bg-[#0D2626] text-[#5CE1B8]'
                : 'border border-slate-200 bg-white text-slate-700 hover:border-[#0D2626]/40'
            }`}
          >
            All
          </button>
          {portfolioData.skillGroups.map((group) => (
            <button
              key={group.id}
              type="button"
              onClick={() => setSelectedGroup(group.id)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                selectedGroup === group.id
                  ? 'bg-[#0D2626] text-[#5CE1B8]'
                  : 'border border-slate-200 bg-white text-slate-700 hover:border-[#0D2626]/40'
              }`}
            >
              {group.title}
            </button>
          ))}
        </div>

        {/* Clean Single-Line Icon + Label Chips */}
        <div className="mt-6 flex flex-wrap gap-2.5 sm:gap-3">
          {visibleSkills.map((skill) => {
            const meta = skillIconMap[skill.name] || {
              icon: Code2,
              badgeColor: 'bg-[#D9F9EE] text-[#0D2626]',
            };
            const Icon = meta.icon;
            return (
              <div
                key={`${skill.group}-${skill.name}`}
                className="inline-flex items-center gap-2.5 rounded-xl border border-slate-200/90 bg-white px-3.5 py-2.5 transition-colors hover:border-[#0D2626]/40"
              >
                <span
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${meta.badgeColor}`}
                >
                  <Icon className="h-4 w-4" />
                </span>
                <span className="whitespace-nowrap text-sm font-semibold text-[#0F172A]">
                  {skill.name}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Soft Skills Dashboard — matching single-line icon chips */}
      <div className="mt-6 rounded-3xl border border-slate-200 bg-white p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-2 md:flex-row md:items-end">
          <div>
            <h3 className="font-display text-2xl font-extrabold tracking-tight text-[#0F172A]">
              Soft <span className="text-emerald-700">Skills</span>
            </h3>
            <p className="mt-1 text-sm text-slate-600">
              How I communicate, collaborate, and ship products in teams.
            </p>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-2.5 sm:gap-3">
          {softSkills.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="inline-flex items-center gap-2.5 rounded-xl border border-slate-200/80 bg-[#F6F8F8] px-3.5 py-2.5 transition-colors hover:border-[#0D2626]/40"
              >
                <span
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${item.badgeColor}`}
                >
                  <Icon className="h-4 w-4" />
                </span>
                <span className="whitespace-nowrap text-sm font-semibold text-[#0F172A]">
                  {item.label}
                </span>
              </div>
            );
          })}
        </div>

        {/* Languages Known */}
        <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-5">
          <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider text-slate-500">
            <Globe className="h-3.5 w-3.5 text-emerald-700" />
            Languages
          </span>
          {['English', 'Hindi', 'Marathi'].map((lang) => (
            <span
              key={lang}
              className="rounded-full border border-emerald-900/10 bg-[#EAF5F1] px-3.5 py-1 text-xs font-bold text-[#0D2626]"
            >
              {lang}
            </span>
          ))}
        </div>
      </div>

      {/* Services I Provide — 4 Clean White Cards in One Horizontal Row */}
      <div id="services" className="mt-14">
        <div className="flex flex-col justify-between gap-2 md:flex-row md:items-end">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-[2px] w-7 bg-[#0D2626]" />
              <span className="font-mono text-xs font-extrabold uppercase tracking-[0.22em] text-[#0D2626]">
                What I Offer
              </span>
            </div>
            <h3 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">
              Services <span className="text-emerald-700">I Provide</span>
            </h3>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slate-600">
            End-to-end engineering and design services tailored for web products and brands.
          </p>
        </div>

        <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <div
              key={service.title}
              className="group overflow-hidden rounded-2xl border border-slate-200 bg-white transition-colors hover:border-[#0D2626]/40"
            >
              <div className="aspect-[16/10] w-full overflow-hidden bg-slate-100">
                <img
                  src={service.image}
                  alt={service.title}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="p-5">
                <h4 className="font-display text-lg font-bold tracking-tight text-[#0F172A]">
                  {service.title}
                </h4>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
