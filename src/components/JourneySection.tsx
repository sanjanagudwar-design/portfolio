import {
  ArrowUpRight,
  BookText,
  Briefcase,
  Compass,
  Flag,
  GraduationCap,
  Layers,
  Rocket,
  Target,
  Trophy,
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

interface HighwayStop {
  title: string;
  status: 'NOW' | 'ONGOING' | 'DONE' | 'GOAL';
  description: string;
  icon: typeof GraduationCap;
  side: 'left' | 'right';
  linkUrl?: string;
  linkLabel?: string;
}

const highwayStops: HighwayStop[] = [
  {
    title: 'B.Tech Foundations',
    status: 'NOW',
    icon: GraduationCap,
    side: 'left',
    description:
      '3rd-year Computer Engineering at JCET, Yavatmal (Autonomous • SGBAU), focused on Java & DSA.',
  },
  {
    title: 'Full-Stack & AI Craft',
    status: 'ONGOING',
    icon: Layers,
    side: 'right',
    description:
      'React, Tailwind CSS, Spring Boot, Node.js, MongoDB, Firebase, Docker & LLM APIs.',
  },
  {
    title: 'Hackathons & Challenges',
    status: 'DONE',
    icon: Trophy,
    side: 'left',
    description:
      'ISRO Bharatiya Antariksh Hackathon 2026, Build Battle 2026 (30-hr) & Google Fund My Crazy.',
  },
  {
    title: 'Products & White Papers',
    status: 'DONE',
    icon: Rocket,
    side: 'right',
    description:
      'Shipped SpeakSmart, Evenly, DukaanBrain, Smart Mandi & SantraScan — 5 Zenodo DOI white papers.',
    linkUrl: 'https://doi.org/10.5281/zenodo.25609116',
    linkLabel: 'Zenodo DOI',
  },
  {
    title: 'Industry Internship',
    status: 'ONGOING',
    icon: Briefcase,
    side: 'left',
    description:
      'Project Intern (Web / App Developer) at Eagle Sora Transcendent Pvt. Ltd. (Sep–Dec 2026, Remote).',
  },
  {
    title: 'Leadership & Goal',
    status: 'GOAL',
    icon: Target,
    side: 'right',
    description:
      'Startup Carnival Coordinator (E-Cell JCOET). Next stop: Software / Full-Stack AI Engineer role.',
  },
];

// Single crisp continuous S-curve road SVG matching the uploaded highway roadmap
// ViewBox: 800 x 1080
const ROAD_PATH = `
  M 0 50
  L 460 50
  C 620 50, 620 220, 460 220
  L 340 220
  C 180 220, 180 390, 340 390
  L 460 390
  C 620 390, 620 560, 460 560
  L 340 560
  C 180 560, 180 730, 340 730
  L 460 730
  C 620 730, 620 900, 460 900
  L 340 900
  C 180 900, 180 1030, 340 1030
  L 800 1030
`;

// Exact centers inside each curve bend (in 800 x 1080 coordinates)
const badgeCoords = [
  { x: 465, y: 135 },
  { x: 335, y: 305 },
  { x: 465, y: 475 },
  { x: 335, y: 645 },
  { x: 465, y: 815 },
  { x: 335, y: 965 },
];

export function JourneySection() {
  return (
    <section id="journey" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      {/* Winding Highway Roadmap Container */}
      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white px-5 py-12 sm:px-10 sm:py-14">
        <div className="mb-8 text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EAF5F1] px-3.5 py-1 font-mono text-xs font-bold uppercase tracking-wider text-[#0D2626]">
            <Compass className="h-3.5 w-3.5 text-emerald-700" />
            Developer Roadmap
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold text-[#0F172A] sm:text-4xl">
            My Engineering <span className="text-emerald-700">Journey</span>
          </h2>
        </div>

        {/* Desktop Winding S-Curve Highway */}
        <div className="relative mx-auto hidden w-full max-w-[900px] md:block">
          {/* START label */}
          <div className="mb-1 flex items-center gap-2 font-mono text-xs font-extrabold uppercase tracking-[0.2em] text-[#0D2626]">
            <span>START</span>
            <span className="h-2 w-2 rounded-full bg-[#5CE1B8]" />
          </div>

          <div className="relative w-full" style={{ aspectRatio: '800 / 1080' }}>
            {/* Continuous Dark-Teal Asphalt Highway + Dashed Center Line */}
            <svg
              viewBox="0 0 800 1080"
              fill="none"
              className="h-full w-full"
              aria-hidden="true"
            >
              {/* Outer dark-teal road */}
              <path
                d={ROAD_PATH}
                stroke="#0D2626"
                strokeWidth="44"
                strokeLinecap="butt"
                strokeLinejoin="round"
              />
              {/* Crisp white/mint dashed highway divider */}
              <path
                d={ROAD_PATH}
                stroke="#5CE1B8"
                strokeWidth="2.5"
                strokeDasharray="12 10"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

            {/* 6 Nestled Circular Icon Badges + Alternating Text Labels */}
            {highwayStops.map((stop, idx) => {
              const Icon = stop.icon;
              const coord = badgeCoords[idx];
              const isLeftText = stop.side === 'left';

              return (
                <div key={stop.title}>
                  {/* Circular Mint Medallion nestled inside bend */}
                  <div
                    style={{
                      left: `${(coord.x / 800) * 100}%`,
                      top: `${(coord.y / 1080) * 100}%`,
                    }}
                    className="absolute z-10 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-[6px] border-white bg-[#5CE1B8] text-[#0D2626] ring-2 ring-[#0D2626] lg:h-24 lg:w-24"
                  >
                    <Icon className="h-8 w-8 lg:h-9 lg:w-9" />
                  </div>

                  {/* Text block on opposite side of bend */}
                  <div
                    style={{
                      top: `${(coord.y / 1080) * 100}%`,
                      ...(isLeftText
                        ? { right: `${((800 - coord.x + 68) / 800) * 100}%` }
                        : { left: `${((coord.x + 68) / 800) * 100}%` }),
                    }}
                    className={`absolute z-10 w-[260px] -translate-y-1/2 lg:w-[300px] ${
                      isLeftText ? 'text-right' : 'text-left'
                    }`}
                  >
                    <div
                      className={`flex flex-wrap items-center gap-2 ${
                        isLeftText ? 'justify-end' : 'justify-start'
                      }`}
                    >
                      <h3 className="font-display text-lg font-extrabold text-[#0F172A] lg:text-xl">
                        {stop.title}
                      </h3>
                      <span className="rounded-md bg-[#EAF5F1] px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#0D2626]">
                        {stop.status}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600 lg:text-[13px]">
                      {stop.description}
                    </p>
                    {stop.linkUrl && (
                      <a
                        href={stop.linkUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-1.5 inline-flex items-center gap-1 font-mono text-xs font-bold text-emerald-700 hover:underline"
                      >
                        {stop.linkLabel}
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              );
            })}

            {/* GOAL Flag at bottom-right road exit */}
            <div className="absolute bottom-[4%] right-[6%] flex flex-col items-center">
              <Flag className="h-8 w-8 fill-[#0D2626] text-[#0D2626]" />
              <span className="mt-1 font-mono text-xs font-extrabold uppercase tracking-[0.2em] text-[#0D2626]">
                GOAL
              </span>
            </div>
          </div>
        </div>

        {/* Mobile Vertical Dashed Highway */}
        <div className="relative space-y-6 pl-10 md:hidden">
          <div
            aria-hidden="true"
            className="absolute bottom-4 left-4 top-2 w-[3px] border-l-[6px] border-[#0D2626]"
          />
          <div className="mb-2 font-mono text-xs font-extrabold uppercase tracking-[0.2em] text-[#0D2626]">
            START
          </div>
          {highwayStops.map((stop) => {
            const Icon = stop.icon;
            return (
              <div key={stop.title} className="relative flex items-start gap-3">
                <span className="absolute -left-10 flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#0D2626] bg-[#5CE1B8] text-[#0D2626]">
                  <Icon className="h-4 w-4" />
                </span>
                <div className="rounded-2xl border border-slate-100 bg-[#F6F8F8] p-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-display text-base font-extrabold text-[#0F172A]">
                      {stop.title}
                    </h3>
                    <span className="rounded bg-[#EAF5F1] px-1.5 py-0.5 font-mono text-[10px] font-bold text-[#0D2626]">
                      {stop.status}
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">{stop.description}</p>
                </div>
              </div>
            );
          })}
          <div className="inline-flex items-center gap-1.5 font-mono text-xs font-extrabold uppercase tracking-[0.2em] text-[#0D2626]">
            <Flag className="h-4 w-4 fill-[#0D2626]" />
            GOAL
          </div>
        </div>
      </div>

      {/* Published White Papers — Academic Paper-Cover Shelf */}
      <div id="whitepapers" className="mt-12 rounded-3xl bg-[#0D2626] p-6 text-white sm:p-9">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="h-[2px] w-7 bg-[#5CE1B8]" />
              <span className="font-mono text-xs font-extrabold uppercase tracking-[0.22em] text-[#5CE1B8]">
                Research Shelf
              </span>
            </div>
            <h3 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-white">
              Published <span className="text-[#5CE1B8]">White Papers</span>
            </h3>
          </div>
          <span className="w-fit rounded-full border border-[#5CE1B8]/40 bg-[#5CE1B8]/10 px-3.5 py-1 font-mono text-xs font-bold text-[#5CE1B8]">
            {portfolioData.writeups.length} Zenodo DOIs • CC BY 4.0
          </span>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {portfolioData.writeups.map((post, idx) => (
            <article
              key={post.title}
              className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-white/15 bg-white text-[#0F172A] transition-transform duration-200 hover:-translate-y-1.5"
            >
              <div>
                {/* Top printed-paper accent strip */}
                <div className="flex items-center justify-between border-b border-slate-100 bg-[#EAF5F1] px-4 py-2.5">
                  <span className="font-mono text-[10px] font-extrabold tracking-widest text-[#0D2626]">
                    WP-0{idx + 1}
                  </span>
                  <span className="font-mono text-[10px] font-semibold text-emerald-700">
                    {post.date}
                  </span>
                </div>

                <div className="p-4">
                  <BookText className="h-5 w-5 text-emerald-700" />
                  <h4 className="mt-2.5 line-clamp-3 font-display text-[15px] font-extrabold leading-snug text-[#0D2626]">
                    {post.title}
                  </h4>
                  <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-slate-600">
                    {post.summary}
                  </p>
                </div>
              </div>

              <div className="border-t border-slate-100 px-4 py-3">
                {post.url && (
                  <a
                    href={post.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#0D2626] px-3 py-2 text-xs font-bold text-[#5CE1B8] transition-colors hover:bg-[#134E4A]"
                  >
                    Read on Zenodo
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
