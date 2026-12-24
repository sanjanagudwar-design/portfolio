import { Code2, Compass, HeartHandshake, Palette } from 'lucide-react';

const cards = [
  {
    icon: Compass,
    label: 'How I Build',
    title: 'Ship first, refine fast',
    description:
      'I care less about perfect plans on paper and more about working software in users’ hands—then documenting architecture decisions clearly in white papers.',
  },
  {
    icon: Code2,
    label: 'Currently Learning',
    title: 'Java DSA & Spring Boot',
    description:
      'Sharpening problem-solving daily on LeetCode in Java while deepening Spring Boot REST APIs, Docker workflows, and production AI evaluation.',
  },
  {
    icon: Palette,
    label: 'Creative Edge',
    title: 'Design meets engineering',
    description:
      'My background in graphic design and UI/UX shapes how I structure dashboards, typography, and user flows—not just backend logic.',
  },
  {
    icon: HeartHandshake,
    label: 'Team Energy',
    title: 'Hackathons & community',
    description:
      'From leading Team Build Bridge in the Nagpur RISE cohort to coordinating E-Cell JCOET Startup Carnival, I thrive in collaborative sprints.',
  },
];

export function BeyondResumeSection() {
  return (
    <section id="beyond" className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="rounded-3xl border border-emerald-900/10 bg-[#EAF5F1] p-6 sm:p-9">
        <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-[2px] w-7 bg-[#0D2626]" />
              <span className="font-mono text-xs font-extrabold uppercase tracking-[0.22em] text-[#0D2626]">
                Beyond the Resume
              </span>
            </div>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#0D2626] sm:text-4xl">
              How I Think &amp; <span className="text-emerald-700">Work</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slate-600">
            A quick glimpse behind the projects, GPAs, and certificates.
          </p>
        </div>

        <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.title}
                className="group flex flex-col rounded-2xl border border-slate-200/80 bg-white p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0D2626]/40"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0D2626] text-[#5CE1B8] transition-transform duration-200 group-hover:scale-105">
                  <Icon className="h-5 w-5" />
                </span>
                <span className="mt-4 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-emerald-700">
                  {card.label}
                </span>
                <h3 className="mt-1 font-display text-lg font-extrabold text-[#0D2626]">
                  {card.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
                  {card.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
