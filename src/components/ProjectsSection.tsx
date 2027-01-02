import { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  FileText,
  FolderGit2,
  Mic,
  Receipt,
  ScanLine,
  Sprout,
  Wallet,
  X,
} from 'lucide-react';
import { portfolioData, ProjectItem } from '../data/portfolioData';

const previewIcons: Record<ProjectItem['previewType'], typeof Mic> = {
  speaksmart: Mic,
  evenly: Wallet,
  dukaan: Receipt,
  mandi: Sprout,
  santra: ScanLine,
};

function BannerVisual({ type }: { type: ProjectItem['previewType'] }) {
  if (type === 'speaksmart') {
    return (
      <div className="flex items-end gap-1.5" aria-hidden="true">
        {[18, 34, 24, 46, 30, 42, 22, 36].map((h, i) => (
          <span
            key={i}
            style={{ height: `${h}px` }}
            className="w-2 rounded-full bg-[#5CE1B8]/70"
          />
        ))}
      </div>
    );
  }
  if (type === 'evenly') {
    return (
      <div className="flex items-end gap-2" aria-hidden="true">
        {[24, 38, 18, 44, 32].map((h, i) => (
          <span
            key={i}
            style={{ height: `${h}px` }}
            className={`w-3.5 rounded-t-md ${i === 3 ? 'bg-[#5CE1B8]' : 'bg-[#5CE1B8]/35'}`}
          />
        ))}
      </div>
    );
  }
  if (type === 'dukaan') {
    return (
      <div className="flex w-28 flex-col gap-1.5" aria-hidden="true">
        <span className="h-2 w-full rounded-full bg-[#5CE1B8]/60" />
        <span className="h-2 w-4/5 rounded-full bg-white/25" />
        <span className="h-2 w-3/5 rounded-full bg-[#5CE1B8]/35" />
      </div>
    );
  }
  if (type === 'mandi') {
    return (
      <div className="flex items-end gap-1.5" aria-hidden="true">
        {[20, 28, 36, 30, 46].map((h, i) => (
          <span
            key={i}
            style={{ height: `${h}px` }}
            className={`w-3 rounded-sm ${i === 4 ? 'bg-[#5CE1B8]' : 'bg-white/20'}`}
          />
        ))}
      </div>
    );
  }
  return (
    <div className="grid grid-cols-3 gap-1.5" aria-hidden="true">
      {Array.from({ length: 6 }).map((_, i) => (
        <span
          key={i}
          className={`h-4 w-4 rounded ${i === 1 || i === 4 ? 'bg-[#5CE1B8]/70' : 'bg-white/15'}`}
        />
      ))}
    </div>
  );
}

interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  fork: boolean;
  archived: boolean;
}

export function ProjectsSection() {
  const [filter, setFilter] = useState<'All' | ProjectItem['category']>('All');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [extraProjects, setExtraProjects] = useState<ProjectItem[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const knownUrls = new Set(
      portfolioData.projects.map((p) => p.githubUrl.toLowerCase().replace(/\/+$/, ''))
    );

    fetch('https://api.github.com/users/sanjanagudwar-design/repos?sort=updated&per_page=30')
      .then((res) => (res.ok ? res.json() : []))
      .then((repos: GitHubRepo[]) => {
        if (!Array.isArray(repos)) return;
        const mapped: ProjectItem[] = repos
          .filter(
            (r) =>
              !r.fork &&
              !r.archived &&
              r.name.toLowerCase() !== 'sanjanagudwar-design' &&
              !knownUrls.has(r.html_url.toLowerCase().replace(/\/+$/, ''))
          )
          .map((r) => ({
            id: `gh-${r.id}`,
            title: r.name.replace(/[-_]+/g, ' '),
            category: 'Full-Stack',
            tagline: r.description || 'Public GitHub repository synced automatically.',
            problem: r.description || 'Open-source project hosted on GitHub.',
            role: 'Creator & Developer',
            techStack: r.language ? [r.language, 'GitHub'] : ['GitHub'],
            liveUrl: r.homepage && r.homepage.startsWith('http') ? r.homepage : undefined,
            liveLabel: 'Live Demo',
            githubUrl: r.html_url,
            resultOrLearning: 'Automatically synced from github.com/sanjanagudwar-design.',
            accent: 'dark',
            previewType: 'dukaan',
            metrics: [
              { label: 'Stars', value: String(r.stargazers_count) },
              { label: 'Source', value: 'GitHub' },
              { label: 'Language', value: r.language || 'Code' },
            ],
          }));
        setExtraProjects(mapped);
      })
      .catch(() => {
        // Silently keep curated projects if GitHub API is unavailable
      });
  }, []);

  const allProjects = [...portfolioData.projects, ...extraProjects];

  const categories: Array<'All' | ProjectItem['category']> = [
    'All',
    'Fintech & Voice',
    'Full-Stack',
    'AI / ML',
  ];

  const visibleProjects =
    filter === 'All'
      ? allProjects
      : allProjects.filter((p) => p.category === filter);

  const scrollByAmount = (direction: 'left' | 'right') => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({
      left: direction === 'left' ? -360 : 360,
      behavior: 'smooth',
    });
  };

  return (
    <section id="projects" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      {/* Header + Filter + Arrows */}
      <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <div className="flex items-center gap-3">
            <span className="h-[2px] w-7 bg-[#0D2626]" />
            <span className="font-mono text-sm font-extrabold uppercase tracking-[0.2em] text-[#0D2626]">
              Selected Projects
            </span>
            <span className="h-[2px] w-7 bg-[#0D2626]" />
          </div>
          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">
            Featured <span className="text-emerald-700">Projects</span>
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  filter === cat
                    ? 'bg-[#0D2626] text-[#5CE1B8]'
                    : 'border border-slate-200 bg-white text-slate-600 hover:border-[#0D2626]/40 hover:text-[#0D2626]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="hidden items-center gap-1.5 sm:flex">
            <button
              type="button"
              onClick={() => scrollByAmount('left')}
              aria-label="Scroll projects left"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-[#0D2626] transition-colors hover:bg-[#0D2626] hover:text-[#5CE1B8]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollByAmount('right')}
              aria-label="Scroll projects right"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-[#0D2626] transition-colors hover:bg-[#0D2626] hover:text-[#5CE1B8]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Horizontal Showcase Row */}
      <div
        ref={scrollRef}
        className="mt-6 flex snap-x snap-mandatory gap-5 overflow-x-auto py-5"
      >
        {visibleProjects.map((project, idx) => {
          const Icon = previewIcons[project.previewType];
          const primaryMetric = project.metrics[0];

          return (
            <article
              key={project.id}
              className="group flex w-[310px] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-3xl border border-[#194545] bg-[#0D2626] text-white transition-colors hover:border-[#5CE1B8]/50 sm:w-[340px]"
            >
              {/* Top Visual Banner */}
              <div className="relative flex h-44 flex-col justify-between overflow-hidden border-b border-white/10 bg-[#091B1B] p-5">
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-[#5CE1B8] px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#0D2626]">
                    {project.category}
                  </span>
                  <span className="font-display text-3xl font-extrabold text-white/15">
                    0{idx + 1}
                  </span>
                </div>

                <div className="flex items-end justify-between gap-3">
                  <div className="flex items-end gap-3.5">
                    <span className="flex items-center justify-center rounded-2xl border border-[#5CE1B8]/30 bg-[#0D2626] p-3 text-[#5CE1B8] transition-transform group-hover:scale-105">
                      <Icon className="h-6 w-6" />
                    </span>
                    <BannerVisual type={project.previewType} />
                  </div>

                  {primaryMetric && (
                    <div className="rounded-xl border border-white/10 bg-white/5 px-3 py-1.5 text-right">
                      <span className="block font-display text-sm font-extrabold text-[#5CE1B8]">
                        {primaryMetric.value}
                      </span>
                      <span className="block text-[10px] uppercase tracking-wider text-slate-300">
                        {primaryMetric.label}
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <h3 className="font-display text-xl font-extrabold leading-snug text-white">
                    {project.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-300">
                    {project.tagline}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.techStack.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-white/15 bg-white/5 px-2.5 py-1 font-mono text-[11px] font-medium text-[#D9F9EE]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Footer Actions */}
                <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-4">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <a
                      href={project.liveUrl || project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      title={project.liveUrl ? 'Open live app' : 'Open GitHub repository'}
                      className="inline-flex items-center gap-1 rounded-lg bg-[#5CE1B8] px-2.5 py-1.5 text-xs font-bold text-[#0D2626] transition-colors hover:bg-[#47CFA5]"
                    >
                      Live
                      <ExternalLink className="h-3 w-3" />
                    </a>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 rounded-lg border border-white/20 px-2.5 py-1.5 text-xs font-semibold text-white transition-colors hover:border-[#5CE1B8] hover:text-[#5CE1B8]"
                    >
                      <FolderGit2 className="h-3 w-3" />
                      Code
                    </a>
                    {project.paperUrl && (
                      <a
                        href={project.paperUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 rounded-lg border border-[#5CE1B8]/40 bg-[#5CE1B8]/10 px-2.5 py-1.5 text-xs font-bold text-[#5CE1B8] transition-colors hover:bg-[#5CE1B8]/20"
                      >
                        <FileText className="h-3 w-3" />
                        Paper
                      </a>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveProject(project)}
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#5CE1B8] hover:text-white"
                  >
                    Details
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Project Details Modal */}
      {activeProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={`${activeProject.title} details`}
        >
          <div className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white p-6 sm:p-8">
            <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4">
              <div>
                <span className="inline-block rounded-full bg-[#D9F9EE] px-3 py-1 text-xs font-bold text-[#0D2626]">
                  {activeProject.category}
                </span>
                <h3 className="mt-2 font-display text-2xl font-extrabold text-[#0F172A]">
                  {activeProject.title}
                </h3>
                <p className="mt-1 text-xs font-semibold text-slate-500">
                  Role: {activeProject.role}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close project details"
                className="rounded-xl border border-slate-200 p-2 text-slate-500 hover:bg-slate-50 hover:text-slate-900"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 space-y-5">
              <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
                {activeProject.tagline}
              </p>

              <div className="rounded-2xl border border-slate-200 bg-[#F6F8F8] p-4">
                <span className="block font-mono text-xs font-bold uppercase tracking-wider text-[#0D2626]">
                  Problem It Solves
                </span>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  {activeProject.problem}
                </p>
              </div>

              <div>
                <span className="block font-mono text-xs font-bold uppercase tracking-wider text-[#0D2626]">
                  Tech Stack
                </span>
                <div className="mt-2 flex flex-wrap gap-2">
                  {activeProject.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 font-mono text-xs font-medium text-[#0D2626]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2.5">
                {activeProject.metrics.map((m) => (
                  <div key={m.label} className="rounded-xl bg-[#EAF5F1] p-3 text-center">
                    <span className="block font-display text-sm font-extrabold text-[#0D2626]">
                      {m.value}
                    </span>
                    <span className="mt-0.5 block text-[11px] text-slate-600">{m.label}</span>
                  </div>
                ))}
              </div>

              <div className="flex items-start gap-2.5 text-sm text-slate-700">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                <p>
                  <strong className="text-[#0D2626]">Result &amp; Learning: </strong>
                  {activeProject.resultOrLearning}
                </p>
              </div>

              <div className="flex flex-wrap gap-2.5 border-t border-slate-100 pt-4">
                <a
                  href={activeProject.liveUrl || activeProject.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#0D2626] px-4 py-2.5 text-xs font-bold text-[#5CE1B8] hover:bg-[#123333]"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  {activeProject.liveUrl ? activeProject.liveLabel || 'Live Demo' : 'View Repo'}
                </a>
                <a
                  href={activeProject.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 px-4 py-2.5 text-xs font-bold text-[#0D2626] hover:bg-slate-50"
                >
                  <FolderGit2 className="h-3.5 w-3.5" />
                  GitHub Repo
                </a>
                {activeProject.paperUrl && (
                  <a
                    href={activeProject.paperUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-700/30 bg-[#EAF5F1] px-4 py-2.5 text-xs font-bold text-[#0D2626] hover:bg-[#D9F9EE]"
                  >
                    <FileText className="h-3.5 w-3.5" />
                    Zenodo White Paper
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
