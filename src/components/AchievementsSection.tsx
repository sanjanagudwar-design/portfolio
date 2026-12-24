import { ArrowUpRight, Award, BookOpen, Rocket, Sparkles, Trophy, Users } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const badgeIcons = [Rocket, Sparkles, Trophy, Users, Award, BookOpen];

export function AchievementsSection() {
  return (
    <section id="achievements" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <div className="flex items-center gap-3">
            <span className="h-[2px] w-7 bg-[#0D2626]" />
            <span className="font-mono text-xs font-extrabold uppercase tracking-[0.22em] text-[#0D2626]">
              Hackathons &amp; Achievements
            </span>
          </div>
          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#0D2626] sm:text-4xl">
            Wins, Cohorts &amp; <span className="text-emerald-700">Milestones</span>
          </h2>
        </div>

        <div className="flex flex-wrap gap-2.5">
          {[
            { value: '6', label: 'Milestones' },
            { value: '3', label: 'Hackathons' },
            { value: '5', label: 'Zenodo DOIs' },
          ].map((stat) => (
            <div
              key={stat.label}
              className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-2"
            >
              <span className="font-display text-lg font-extrabold text-[#0D2626]">
                {stat.value}
              </span>
              <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Trophy Case Grid */}
      <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {portfolioData.achievements.map((item, idx) => {
          const Icon = badgeIcons[idx % badgeIcons.length];
          const isHighlight = idx === 4 || idx === 5;
          return (
            <article
              key={item.title}
              className={`group relative flex flex-col justify-between overflow-hidden rounded-3xl border p-6 transition-all duration-200 hover:-translate-y-1 ${
                isHighlight
                  ? 'border-[#194545] bg-[#0D2626] text-white'
                  : 'border-slate-200 bg-white text-[#0F172A] hover:border-[#0D2626]/40'
              }`}
            >
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute right-5 top-3 font-display text-5xl font-extrabold leading-none ${
                  isHighlight ? 'text-white/10' : 'text-slate-100'
                }`}
              >
                0{idx + 1}
              </span>

              <div className="relative">
                <div className="flex items-center gap-3">
                  <span
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${
                      isHighlight
                        ? 'bg-[#5CE1B8] text-[#0D2626]'
                        : 'bg-[#EAF5F1] text-[#0D2626] group-hover:bg-[#0D2626] group-hover:text-[#5CE1B8]'
                    } transition-colors`}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider ${
                        isHighlight
                          ? 'bg-[#5CE1B8]/15 text-[#5CE1B8]'
                          : 'bg-[#EAF5F1] text-[#0D2626]'
                      }`}
                    >
                      {item.badge}
                    </span>
                    <span
                      className={`font-mono text-xs font-semibold ${
                        isHighlight ? 'text-slate-400' : 'text-slate-500'
                      }`}
                    >
                      {item.year}
                    </span>
                  </div>
                </div>

                <h3
                  className={`mt-5 font-display text-lg font-extrabold leading-snug ${
                    isHighlight ? 'text-white' : 'text-[#0D2626]'
                  }`}
                >
                  {item.title}
                </h3>
                <p
                  className={`mt-1 text-xs font-semibold ${
                    isHighlight ? 'text-[#5CE1B8]' : 'text-emerald-700'
                  }`}
                >
                  {item.context}
                </p>
                <p
                  className={`mt-3 text-sm leading-relaxed ${
                    isHighlight ? 'text-slate-300' : 'text-slate-600'
                  }`}
                >
                  {item.outcome}
                </p>
              </div>

              {item.url && (
                <div
                  className={`mt-5 border-t pt-4 ${
                    isHighlight ? 'border-white/10' : 'border-slate-100'
                  }`}
                >
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noreferrer"
                    className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-bold transition-colors ${
                      isHighlight
                        ? 'bg-[#5CE1B8] text-[#0D2626] hover:bg-[#47CFA5]'
                        : 'bg-[#0D2626] text-[#5CE1B8] hover:bg-[#134E4A]'
                    }`}
                  >
                    View Proof
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}
